import asyncHandler from '../utils/asyncHandler.js';
import { Tweet } from '../models/tweet.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';

const createTweet = asyncHandler(async (req, res) => {
    const {content} = req.body;

    const owner = await User.findById(req.user._id);
    if(!owner) throw new apiError('User not found');

    const tweet = await Tweet.create({
        content,
        owner : req.user._id
    })
});

const editTweet = asyncHandler(async (req, res) => {
    const {content} = req.body;
    const tweet = await Tweet.findByIdAndUpdate(req.params.id , {content}, {new : true})

    if(!tweet) throw new apiError('Tweet not found');

    res
    .status(200)
    .json({
        statuscode : 200, 
        message: 'Tweet updated successfully',
        tweet
    });
})

const deleteTweet = asyncHandler(async (req, res) => {
    const tweet = await Tweet.findByIdAndDelete(req.params.id);
    if(!tweet) throw new apiError('Tweet not found');

    res
    .status(200)
    .json({
        statuscode : 200, 
        message: 'Tweet deleted successfully',
        tweet
    });
})

const getTweets = asyncHandler(async (req, res) => {
    const tweets  = await Tweet.find({owner : req.user._id}).populate('owner').exec();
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

export {
    createTweet,
    editTweet,
    deleteTweet,
    getTweets,
    getTweetById
}