import asyncHandler from '../utils/asyncHandler.js';
import mongoose from 'mongoose';
import { Video } from '../models/video.model.js';
import { User } from '../models/user.model.js';
import { Like } from '../models/like.model.js';
import { Subscription } from '../models/subscription.model.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';
import apiError from '../utils/apiError.js';

const addVideo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;

    if (!title?.trim()) {
        throw new apiError(400, "Title is required");
    }

    const videoFilePath = req.files?.video?.[0]?.path || req.files?.videoFile?.[0]?.path;
    const thumbnailFilePath = req.files?.thumbnail?.[0]?.path;

    if (!videoFilePath) throw new apiError(400, "Video file is required");
    if (!thumbnailFilePath) throw new apiError(400, "Thumbnail is required");

    const uploadVideoToCloudinary = await uploadToCloudinary(videoFilePath, 'video');
    const uploadThumbnailToCloudinary = await uploadToCloudinary(thumbnailFilePath, 'image');

    if (!uploadVideoToCloudinary?.secure_url) throw new apiError(500, "Failed to upload video");
    if (!uploadThumbnailToCloudinary?.secure_url) throw new apiError(500, "Failed to upload thumbnail");

    const video = await Video.create({
        title: title.trim(),
        description: description?.trim() || "",
        videoFile: uploadVideoToCloudinary.secure_url,
        thumbnail: uploadThumbnailToCloudinary.secure_url,
        owner: req.user._id,
        duration: uploadVideoToCloudinary.duration || 0,
        views: 0
    });

    res.status(201).json({
        statuscode: 201,
        message: 'Video added successfully',
        video
    });
});

const deleteVideo = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        throw new apiError(400, 'Invalid video ID');
    }

    const existingVideo = await Video.findById(req.params.id);
    if (!existingVideo) throw new apiError(404, 'Video not found');

    if (existingVideo.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, 'You are not authorized to delete this video');
    }

    const deletedVideo = await Video.findByIdAndDelete(req.params.id);

    res.status(200).json({
        statuscode: 200,
        message: 'Video deleted successfully',
        video: deletedVideo
    });
});

const getVideos = asyncHandler(async (req, res) => {
    const { query, search, sortBy = 'recent', page = 1, limit = 24 } = req.query;
    const searchTerm = (query || search || '').trim();

    const filter = { isPublished: { $ne: false } };
    if (searchTerm) {
        filter.$or = [
            { title: { $regex: searchTerm, $options: 'i' } },
            { description: { $regex: searchTerm, $options: 'i' } }
        ];
    }

    const sortOption = sortBy === 'views'
        ? { views: -1, createdAt: -1 }
        : { createdAt: -1 };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 24));
    const skip = (pageNum - 1) * limitNum;

    const [videos, total] = await Promise.all([
        Video.find(filter)
            .populate('owner', 'fullname username avatar')
            .sort(sortOption)
            .skip(skip)
            .limit(limitNum)
            .lean(),
        Video.countDocuments(filter)
    ]);

    res.status(200).json({
        statuscode: 200,
        message: 'Videos fetched successfully',
        videos,
        total,
        page: pageNum,
        limit: limitNum
    });
});

const getVideoById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new apiError(400, 'Invalid video ID');
    }

    const video = await Video.findById(id)
        .populate('owner', 'fullname username avatar')
        .lean();

    if (!video) throw new apiError(404, 'Video not found');

    const [likesCount, subscriberCount, userLike, userSub] = await Promise.all([
        Like.countDocuments({ video: id }),
        video.owner?._id ? Subscription.countDocuments({ channel: video.owner._id }) : 0,
        req.user?._id ? Like.exists({ video: id, likeBy: req.user._id }) : null,
        req.user?._id && video.owner?._id
            ? Subscription.exists({ subscriber: req.user._id, channel: video.owner._id })
            : null
    ]);

    res.status(200).json({
        statuscode: 200,
        message: 'Video fetched successfully',
        video: {
            ...video,
            likesCount,
            isLiked: Boolean(userLike),
            subscriberCount,
            isSubscribed: Boolean(userSub)
        }
    });
});

const viewVideo = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        throw new apiError(400, 'Invalid video ID');
    }

    const video = await Video.findById(req.params.id)
        .populate('owner', 'fullname username avatar')
        .lean();
    if (!video) throw new apiError(404, 'Video not found');

    res.status(200).json({
        statuscode: 200,
        message: 'Video viewed successfully',
        video
    });
});

const views = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        throw new apiError(400, 'Invalid video ID');
    }

    const video = await Video.findByIdAndUpdate(
        req.params.id,
        { $inc: { views: 1 } },
        { new: true }
    );
    if (!video) throw new apiError(404, 'Video not found');

    if (req.user?._id) {
        await User.findByIdAndUpdate(
            req.user._id,
            {
                $addToSet: { watchHistory: video._id }
            }
        );
    }

    res.status(200).json({
        statuscode: 200,
        message: 'Video view count incremented successfully',
        video
    });
});

const getUserVideos = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
        throw new apiError(400, 'Invalid user ID');
    }

    const videos = await Video.find({ owner: req.params.userId })
        .populate('owner', 'fullname username avatar')
        .sort({ createdAt: -1 })
        .lean();

    res.status(200).json({
        statuscode: 200,
        message: 'User videos fetched successfully',
        videos
    });
});

export {
    addVideo,
    deleteVideo,
    getVideos,
    getVideoById,
    viewVideo,
    views,
    getUserVideos
};
    