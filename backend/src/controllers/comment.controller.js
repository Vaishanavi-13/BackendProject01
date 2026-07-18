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

    const commentData = {
        owner: userId,
        content
    };

    if (videoId) {
        const video = await Video.findById(videoId);
        if (!video) throw new apiError('Video not found');
        commentData.video = videoId;
    } else if (tweetId) {
        // Assume tweet exists for brevity, or we can check
        commentData.tweet = tweetId;
    }

    const comment = await Comment.create(commentData);

    res.status(201).json({ message: 'Comment created successfully', comment });
});

const getComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({ video: req.params.videoId }).populate('owner').exec();
    res.status(200).json({ message: 'Comments fetched successfully', comments });
});

const getTweetComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({ tweet: req.params.tweetId }).populate('owner').exec();
    res.status(200).json({ message: 'Tweet comments fetched successfully', comments });
});

const getCommentById = asyncHandler(async (req, res) => {
    const comment = await Comment.findById(req.params.id).populate('owner').exec();  
    if(!comment) throw new apiError('Comment not found');
    res.
    status(200)
    .json({
        statuscode : 200, 
        message: 'Comment fetched successfully',
        comment
    });
}
);

const updateComment = asyncHandler (async(req, res) => {

    const {content} = req.body;

    const comment = await Comment.findByIdAndUpdate(req.params.id, {content} , {new : true}).exec();
    if(!comment) throw new apiError('Comment not found');
    res
    .status(200)
    .json({
        statuscode : 200, 
        message: 'Comment updated successfully',
        comment
    });

})

const deleteComment = asyncHandler(async (req, res) => {
    const comment = await Comment.findByIdAndDelete(req.params.id).exec();
    if(!comment) throw new apiError('Comment not found');
    res
    .status(200)
    .json({
        statuscode : 200, 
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