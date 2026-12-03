import asyncHandler from '../utils/asyncHandler.js';
import { Comment } from '../models/comment.model.js';
import { Video } from '../models/video.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';

const createComment = asyncHandler(async (req, res) => {
    const { videoId, tweetId, content } = req.body;
    const userId = req.user._id;

    if (!videoId && !tweetId) {
        throw new apiError(400, 'Video or Tweet ID is required');
    }

    if (!content?.trim()) {
        throw new apiError(400, 'Comment content is required');
    }

    const commentData = {
        owner: userId,
        content: content.trim()
    };

    if (videoId) {
        const video = await Video.findById(videoId);
        if (!video) throw new apiError(404, 'Video not found');
        commentData.video = videoId;
    } else if (tweetId) {
        commentData.tweet = tweetId;
    }

    const createdComment = await Comment.create(commentData);
    const comment = await Comment.findById(createdComment._id)
        .populate('owner', 'fullname username avatar')
        .lean();

    res.status(201).json({ message: 'Comment created successfully', comment });
});

const getComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({ video: req.params.videoId })
        .populate('owner', 'fullname username avatar')
        .sort({ createdAt: -1 })
        .lean();
    res.status(200).json({ message: 'Comments fetched successfully', comments });
});

const getTweetComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({ tweet: req.params.tweetId })
        .populate('owner', 'fullname username avatar')
        .sort({ createdAt: -1 })
        .lean();
    res.status(200).json({ message: 'Tweet comments fetched successfully', comments });
});

const getCommentById = asyncHandler(async (req, res) => {
    const comment = await Comment.findById(req.params.id)
        .populate('owner', 'fullname username avatar')
        .lean();
    if (!comment) throw new apiError(404, 'Comment not found');
    res
        .status(200)
        .json({
            statuscode: 200,
            message: 'Comment fetched successfully',
            comment
        });
});

const updateComment = asyncHandler(async (req, res) => {
    const { content } = req.body;

    const existing = await Comment.findById(req.params.id);
    if (!existing) throw new apiError(404, 'Comment not found');
    if (existing.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, 'You are not authorized to update this comment');
    }

    const comment = await Comment.findByIdAndUpdate(req.params.id, { content }, { new: true })
        .populate('owner', 'fullname username avatar');
    res
        .status(200)
        .json({
            statuscode: 200,
            message: 'Comment updated successfully',
            comment
        });
});

const deleteComment = asyncHandler(async (req, res) => {
    const existing = await Comment.findById(req.params.id);
    if (!existing) throw new apiError(404, 'Comment not found');
    if (existing.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, 'You are not authorized to delete this comment');
    }

    await Comment.findByIdAndDelete(req.params.id).exec();
    res
        .status(200)
        .json({
            statuscode: 200,
            message: 'Comment deleted successfully'
        });
});


export {
    createComment,
    getComments,
    getTweetComments,
    getCommentById,
    updateComment,
    deleteComment
}