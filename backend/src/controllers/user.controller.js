import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import { User } from "../models/user.model.js";
import {uploadToCloudinary} from "../utils/cloudinary.js"
import apiResponse from "../utils/apiResponse.js"
import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { Subscription } from "../models/subscription.model.js";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const isProduction = process.env.NODE_ENV === "production" || process.env.RENDER === "true" || process.env.VERCEL === "1";

const getCookieOptions = () => ({
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
});

const generateRefreshAndAccessToken = async(userId) =>{
    const user = await User.findById(userId);

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({validateBeforeSave : false});

    return {accessToken, refreshToken};
}

const register = asyncHandler(async (req, res) => {
    const { username, email, fullname, password } = req.body;

    if ([username, email, fullname, password].some((field) => !field || String(field).trim() === "")) {
        throw new apiError(400, "All fields are required");
    }

    const normalizedUsername = username.trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedFullname = fullname.trim();

    if (password.length < 6) {
        throw new apiError(400, "Password must be at least 6 characters long");
    }

    const existingUser = await User.findOne({
        $or: [{ email: normalizedEmail }, { username: normalizedUsername }]
    });

    if (existingUser) {
        throw new apiError(409, "This username or email already exists");
    }

    const avatarLocalFilePath = req.files?.avatar?.[0]?.path;
    const coverImageLocalFilePath = req.files?.coverImage?.[0]?.path;

    if (!avatarLocalFilePath) throw new apiError(400, "Avatar is required");

    const avatar = await uploadToCloudinary(avatarLocalFilePath);
    const coverImage = coverImageLocalFilePath ? await uploadToCloudinary(coverImageLocalFilePath) : null;

    if (!avatar?.secure_url && !avatar?.url) {
        throw new apiError(500, "Failed to upload avatar image");
    }

    const userCreationInDB = await User.create({
        username: normalizedUsername,
        fullname: normalizedFullname,
        avatar: avatar.secure_url || avatar.url,
        coverImage: coverImage?.secure_url || coverImage?.url || "",
        email: normalizedEmail,
        password
    });

    const checkUser = await User.findById(userCreationInDB._id)
        .select("-password -refreshToken");

    if (!checkUser) throw new apiError(500, "Something went wrong while registering a user");

    return res.status(201).json(
        new apiResponse(
            201,
            "User registered successfully",
            checkUser
        )
    );
});

const loginUser = asyncHandler(async (req, res) => {
    const { identifier, email, username, password } = req.body;

    const rawLogin = identifier || email || username;
    if (!rawLogin || !String(rawLogin).trim()) {
        throw new apiError(400, "Email or username is required");
    }

    if (!password) {
        throw new apiError(400, "Password is required");
    }

    const normalizedLogin = String(rawLogin).trim().toLowerCase();
    const queryConditions = [{ email: normalizedLogin }, { username: normalizedLogin }];

    if (email && username && email.trim().toLowerCase() !== username.trim().toLowerCase()) {
        queryConditions.push(
            { email: email.trim().toLowerCase() },
            { username: username.trim().toLowerCase() }
        );
    }

    const user = await User.findOne({
        $or: queryConditions
    });

    if (!user) throw new apiError(404, "User not found");

    const isPasswordValid = await user.isPasswordMatch(password);

    if (!isPasswordValid) throw new apiError(401, "Invalid credentials");

    const { accessToken, refreshToken } = await generateRefreshAndAccessToken(user._id);

    const options = getCookieOptions();

    const loggedUser = await User.findById(user._id)
        .select("-password -refreshToken");

    return res
        .status(200)
        .cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .json({
            statuscode: 200,
            data: {
                user: loggedUser,
                accessToken,
                refreshToken
            },
            message: "User logged in successfully"
        });
});

const logoutUser = asyncHandler(async (req, res) => {

        await User.findByIdAndUpdate(
            req.user._id,
            {
                refreshToken : undefined
            },
            {
                new : true
            }

        )

        const options = getCookieOptions();

    return res
    .status(200)
    .clearCookie("refreshToken", options)
    .clearCookie("accessToken", options)
    .json(
        {
            statuscode : 200,
            data : {},
            message: "User logged out successfully"
        }
    )

})

const refreshAccess = asyncHandler(async (req, res) => {
    const incomingRefreshToken =
        req.cookies?.refreshToken ||
        req.body?.refreshToken ||
        req.header("Authorization")?.replace("Bearer ", "");

    if (!incomingRefreshToken) throw new apiError(401, "Unauthorized Access");

    try {
        const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);

        const user = await User.findById(decodedToken?._id);

        if (!user || incomingRefreshToken !== user.refreshToken) {
            throw new apiError(401, "Invalid refresh token");
        }

        const options = getCookieOptions();

        const { accessToken, refreshToken: newRefreshToken } = await generateRefreshAndAccessToken(user._id);

        return res.status(200)
            .cookie("refreshToken", newRefreshToken, options)
            .cookie("accessToken", accessToken, options)
            .json({
                statuscode: 200,
                data: {
                    accessToken,
                    refreshToken: newRefreshToken
                },
                message: "Access token refreshed successfully",
            });
    } catch (error) {
        throw new apiError(401, error?.message || "Invalid Refresh Token");
    }
});

const changeCurrentPassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
        throw new apiError(400, "Old and new passwords are required");
    }
    if (newPassword.length < 6) {
        throw new apiError(400, "New password must be at least 6 characters long");
    }

    const user = await User.findById(req.user._id);
    if (!user) throw new apiError(404, "User not found");

    const isPasswordCorrect = await user.isPasswordMatch(oldPassword);
    if (!isPasswordCorrect) throw new apiError(401, "Old password is incorrect");

    user.password = newPassword;
    await user.save({ validateBeforeSave: false });

    return res
        .status(200)
        .json(
            new apiResponse(200, "Password changed successfully", {})
        );
});

const getCurrentUser = asyncHandler(async (req, res) => {
    return res
    .status(200)
    .json({
        statuscode : 200,
        data : {
            user : req.user
        },
        message : "Current user fetched successfully"
    })
})

const updateUserAccount = asyncHandler(async (req, res) => {
    const { fullname, email } = req.body;

    if (!fullname?.trim() && !email?.trim()) {
        throw new apiError(400, "Fullname or email is required");
    }

    const updates = {};
    if (fullname?.trim()) updates.fullname = fullname.trim();
    if (email?.trim()) updates.email = email.trim().toLowerCase();

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        updates,
        { new: true }
    ).select("-password -refreshToken");

    return res
        .status(200)
        .json({
            statuscode: 200,
            data: {
                user
            },
            message: "User account updated successfully"
        });
});

const updateAvatar = asyncHandler(async (req,res) => {
    const avatarLocalPath = req.file?.path

    if(!avatarLocalPath) throw new apiError(400, "Avatar file is required");

    const avatar = await uploadToCloudinary(avatarLocalPath)

    if(!avatar.url) throw new apiError(400, "Error while uploading avatar")

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        { avatar: avatar.url },
        { new: true }
    ).select("-password -refreshToken")

    return res
    .status(200)
    .json({
        statuscode : 200,
        data : {
            avatar: user.avatar
        },
        message : "Avatar updated successfully"
    })
})

const updateCoverImage = asyncHandler(async (req,res) => {
    const coverImageLocalPath = req.file?.path

    if(!coverImageLocalPath) throw new apiError(400, "Cover image file is required");

    const coverImage = await uploadToCloudinary(coverImageLocalPath)    

    if(!coverImage.url) throw new apiError(400, "Error while uploading cover image")

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        { coverImage: coverImage.url },
        { new: true }
    ).select("-password -refreshToken")

    return res
    .status(200)
    .json({
        statuscode : 200,
        data : {
            coverImage: user.coverImage
        },
        message : "Cover image updated successfully"
    })
})


const getChannelProfile = asyncHandler(async (req, res) => {

    const { username } = req.params;

    if (!username) {
        throw new apiError(400, "Username is missing");
    }

    const channel = await User.aggregate([
        {
            $match: {
                username: username.toLowerCase()
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "channel",
                as: "subscribers"
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "subscriber",
                as: "subscriptions"
            }
        },
        {
            $addFields: {
                subscriberCount: {
                    $size: "$subscribers"
                },
                subscriptionCount: {
                    $size: "$subscriptions"
                },
                isSubscribed: {
                    $cond: {
                        if: req.user?._id ? {
                            $in: [
                                req.user._id,
                                "$subscribers.subscriber"
                            ]
                        } : false,
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                fullname: 1,
                username: 1,
                email: 1,
                avatar: 1,
                coverImage: 1,
                subscriberCount: 1,
                subscriptionCount: 1,
                isSubscribed: 1
            }
        }
    ]);

    if (!channel.length) {
        throw new apiError(404, "Channel not found");
    }

    return res.status(200).json({
        statuscode: 200,
        data: channel[0],
        message: "Channel profile fetched successfully"
    });

});

const getWatchHistory = asyncHandler(async (req, res) => {

    const user = await User.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(req.user._id)
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "watchHistory",
                foreignField: "_id",
                as: "watchHistory",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "owner",
                            pipeline: [
                                {
                                    $project: {
                                        fullname: 1,
                                        username: 1,
                                        avatar: 1
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields: {
                            owner: {
                                $first: "$owner"
                            }
                        }
                    }
                ]
            }
        }
    ]);

    if (!user.length) {
        throw new apiError(404, "User not found");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            {
                watchHistory: user[0].watchHistory
            },
            "Watch history fetched successfully"
        )
    );

});

export {
    register,
    loginUser,
    logoutUser,
    refreshAccess,
    changeCurrentPassword,
    getCurrentUser,
    updateUserAccount,
    updateAvatar,
    updateCoverImage,
    getChannelProfile,
    getWatchHistory
}