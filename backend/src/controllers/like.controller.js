import asyncHandler from '../utils/asyncHandler.js';
import { Comment } from '../models/comment.model.js';
import { Video } from '../models/video.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';

const createLike = asyncHandler(async (req, res) => {
    const { videoId, commentId, tweetId } = req.body;
    const userId = req.user._id;

    let like;

    if (videoId) {
        const video = await Video.findById(videoId);
        if (!video) {
            throw new apiError('Video not found');
        }
        like = await Like.create({
            video: videoId,
            user: userId
        });
    }
    if (commentId) {
        const comment = await Comment.findById(commentId);
        if (!comment) {
            throw new apiError('Comment not found');
        }
        like = await Like.create({
            comment: commentId,
            user: userId
        });
    }
    if (tweetId) {
        const tweet = await Tweet.findById(tweetId);
        if (!tweet) {
            throw new apiError('Tweet not found');
        }
        like = await Like.create({
            tweet: tweetId,
            user: userId
        });
    }

    res.status(201).json({ message: 'Like created successfully', like });
});

const getLikes = asyncHandler(async (req, res) => {
    const likes = await Like.find({ likeBy: req.user._id }).populate('video comment tweet').exec();
    res.status(200).json({ message: 'Likes fetched successfully', likes });
});

const getLikeById = asyncHandler(async (req, res) => {
    const like = await Like.findById(req.params.id).populate('video comment tweet').exec();
    if (!like) {
        throw new apiError('Like not found');
    }
    res.status(200).json({ message: 'Like fetched successfully', like });
});

const deleteLike = asyncHandler(async (req, res) => {
    const like = await Like.findById(req.params.id).exec(); 
    if(!like) throw new apiError('Like Not found');
    await like.remove();
    res.status(200).json({ message: 'Like deleted successfully' });
});

export {
    createLike,
    getLikes,
    getLikeById,
    deleteLike
}