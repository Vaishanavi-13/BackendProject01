import asyncHandler from '../utils/asyncHandler.js';
import { Video } from '../models/video.model.js';
import { User } from '../models/user.model.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';
import apiError from '../utils/apiError.js';

const addVideo = asyncHandler(async (req, res) => {
    const {title, description} = req.body;

    const videoFilePath =  req.files ? req.files.video[0].path : null;
    const thumbnailFilePath = req.files ? req.files.thumbnail[0].path : null;

    const uploadVideoToCloudinary = await uploadToCloudinary(videoFilePath, 'video');
    const uploadThumbnailToCloudinary = await uploadToCloudinary(thumbnailFilePath, 'image');

    const viewsCount = 0;

    const video = await Video.create({
        title,
        description,
        videoFile: uploadVideoToCloudinary.secure_url,
        thumbnail: uploadThumbnailToCloudinary.secure_url,
        owner: req.user._id,
        duration: uploadVideoToCloudinary.duration,
        views: viewsCount
    });

    res.status(201).json({
        statuscode: 201,
        message: 'Video added successfully',
        video
    });
});

const deleteVideo = asyncHandler(async (req, res) => { 
    const video = await video.findByIdAndDelete(req.params.id);
    if(!video) throw new apiError('Video not found');

    res.status(200).json({
        statuscode: 200,
        message: 'Video deleted successfully',
        video
    });
});

const getVideos = asyncHandler(async (req, res) => {

    const videos = await Video.find({owner : req.user._id}).populate('owner').exec();

    res.status(200).json({
        statuscode: 200,
        message: 'Videos fetched successfully',
        videos
    });
})

const getVideoById = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id).populate('owner').exec();
    if(!video) throw new apiError('Video not found');
    res.status(200).json({
        statuscode: 200,
        message: 'Video fetched successfully',
        video
    });
})

const viewVideo = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);
    if(!video) throw new apiError('Video not found');  

    res.status(200).json({
        statuscode: 200,
        message: 'Video viewed successfully',
        video
    });

})

const views = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);
    if(!video) throw new apiError('Video not found');

    video.views += 1;
    await video.save();
    res.status(200).json({
        statuscode: 200,
        message: 'Video view count incremented successfully',
        video
    });
})

export {
    addVideo,
    deleteVideo,
    getVideos,
    getVideoById,
    viewVideo,
    views
}
    