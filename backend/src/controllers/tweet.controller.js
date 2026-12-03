import asyncHandler from '../utils/asyncHandler.js';
import { Tweet } from '../models/tweet.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';
import mongoose from 'mongoose';

const createTweet = asyncHandler(async (req, res) => {
    const { content } = req.body;
    if (!content?.trim()) {
        throw new apiError(400, 'Tweet content is required');
    }

    const owner = await User.findById(req.user._id);
    if (!owner) throw new apiError(404, 'User not found');

    const tweet = await Tweet.create({
        content: content.trim(),
        owner: req.user._id
    });

    res.status(201).json({
        statuscode: 201,
        message: 'Tweet created successfully',
        tweet
    });
});

const editTweet = asyncHandler(async (req, res) => {
    const { content } = req.body;
    const tweet = await Tweet.findByIdAndUpdate(req.params.id, { content }, { new: true });

    if (!tweet) throw new apiError(404, 'Tweet not found');

    res
        .status(200)
        .json({
            statuscode: 200,
            message: 'Tweet updated successfully',
            tweet
        });
});

const deleteTweet = asyncHandler(async (req, res) => {
    const tweet = await Tweet.findByIdAndDelete(req.params.id);
    if (!tweet) throw new apiError(404, 'Tweet not found');

    res
        .status(200)
        .json({
            statuscode: 200,
            message: 'Tweet deleted successfully',
            tweet
        });
});

const getTweets = asyncHandler(async (req, res) => {
    const userId = req.user?._id;
    const tweets = await Tweet.aggregate([
        {
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner"
            }
        },
        {
            $unwind: "$owner"
        },
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "tweet",
                as: "likes"
            }
        },
        {
            $addFields: {
                likesCount: { $size: "$likes" },
                isLiked: {
                    $cond: {
                        if: userId ? { $in: [new mongoose.Types.ObjectId(userId), "$likes.likeBy"] } : false,
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                content: 1,
                createdAt: 1,
                updatedAt: 1,
                likesCount: 1,
                isLiked: 1,
                "owner._id": 1,
                "owner.username": 1,
                "owner.fullname": 1,
                "owner.avatar": 1
            }
        },
        {
            $sort: { createdAt: -1 }
        }
    ]);
    res
    .status(200)
    .json({
        statuscode : 200, 
        message: 'Tweets fetched successfully',
        tweets
    });
})

const getTweetById = asyncHandler(async (req, res) => {
    const tweet = await Tweet.findById(req.params.id).populate('owner').exec();
    if(!tweet) throw new apiError('Tweet not found');   
    res
    .status(200)
    .json({ 
        statuscode : 200, 
        message: 'Tweet fetched successfully',
        tweet
    });
});

const getUserTweets = asyncHandler(async (req, res) => {
    const userId = req.user?._id;
    const targetUserId = req.params.userId;

    const tweets = await Tweet.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(targetUserId)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner"
            }
        },
        {
            $unwind: "$owner"
        },
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "tweet",
                as: "likes"
            }
        },
        {
            $addFields: {
                likesCount: { $size: "$likes" },
                isLiked: {
                    $cond: {
                        if: userId ? { $in: [new mongoose.Types.ObjectId(userId), "$likes.likeBy"] } : false,
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                content: 1,
                createdAt: 1,
                updatedAt: 1,
                likesCount: 1,
                isLiked: 1,
                "owner._id": 1,
                "owner.username": 1,
                "owner.fullname": 1,
                "owner.avatar": 1
            }
        },
        {
            $sort: { createdAt: -1 }
        }
    ]);
    res.status(200).json({
        statuscode: 200,
        message: 'User tweets fetched successfully',
        tweets
    });
});

export {
    createTweet,
    editTweet,
    deleteTweet,
    getTweets,
    getTweetById,
    getUserTweets
}