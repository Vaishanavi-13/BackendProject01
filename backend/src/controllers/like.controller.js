import asyncHandler from '../utils/asyncHandler.js';
import { Like } from '../models/like.model.js';
import apiError from '../utils/apiError.js';

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const userId = req.user._id;

    const existingLike = await Like.findOne({ video: videoId, likeBy: userId });

    if (existingLike) {
        await Like.findByIdAndDelete(existingLike._id);
        return res.status(200).json({ message: 'Video unliked successfully', isLiked: false });
    } else {
        await Like.create({ video: videoId, likeBy: userId });
        return res.status(201).json({ message: 'Video liked successfully', isLiked: true });
    }
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params;
    const userId = req.user._id;

    const existingLike = await Like.findOne({ comment: commentId, likeBy: userId });

    if (existingLike) {
        await Like.findByIdAndDelete(existingLike._id);
        return res.status(200).json({ message: 'Comment unliked successfully', isLiked: false });
    } else {
        await Like.create({ comment: commentId, likeBy: userId });
        return res.status(201).json({ message: 'Comment liked successfully', isLiked: true });
    }
});

const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params;
    const userId = req.user._id;

    const existingLike = await Like.findOne({ tweet: tweetId, likeBy: userId });

    if (existingLike) {
        await Like.findByIdAndDelete(existingLike._id);
        return res.status(200).json({ message: 'Tweet unliked successfully', isLiked: false });
    } else {
        await Like.create({ tweet: tweetId, likeBy: userId });
        return res.status(201).json({ message: 'Tweet liked successfully', isLiked: true });
    }
});

const getLikedVideos = asyncHandler(async (req, res) => {
    const likes = await Like.find({ likeBy: req.user._id, video: { $exists: true } })
        .populate({
            path: 'video',
            populate: {
                path: 'owner',
                select: 'fullname username avatar'
            }
        }).exec();
    const videos = likes.map(like => like.video).filter(video => video !== null);
    res.status(200).json({ message: 'Liked videos fetched successfully', videos });
});

const getLikedComments = asyncHandler(async (req, res) => {
    const likes = await Like.find({ likeBy: req.user._id, comment: { $exists: true } }).populate('comment').exec();
    const comments = likes.map(like => like.comment).filter(comment => comment !== null);
    res.status(200).json({ message: 'Liked comments fetched successfully', comments });
});

const getLikedTweets = asyncHandler(async (req, res) => {
    const likes = await Like.find({ likeBy: req.user._id, tweet: { $exists: true } }).populate('tweet').exec();
    const tweets = likes.map(like => like.tweet).filter(tweet => tweet !== null);
    res.status(200).json({ message: 'Liked tweets fetched successfully', tweets });
});

export {
    toggleVideoLike,
    toggleCommentLike,
    toggleTweetLike,
    getLikedVideos,
    getLikedComments,
    getLikedTweets
}