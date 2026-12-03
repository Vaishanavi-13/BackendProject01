import asyncHandler from "../utils/asyncHandler.js";
import { Playlist } from "../models/playlist.model.js";
import apiError from "../utils/apiError.js";

const createPlaylist = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const owner = req.user._id; 

    const videos = []; // Initialize an empty array for videos
    if (req.body.videos && Array.isArray(req.body.videos)) {
        req.body.videos.forEach(video => {
            const videoId = video._id || video; 
            videos.push(videoId); 
        });
    }

    const playlist = await Playlist.create({
        name,
        description,
        owner,
        videos
    });

    res.status(201).json({ message: 'Playlist created successfully', playlist });
});

const getPlaylists = asyncHandler(async (req, res) => {
    const playlists = await Playlist.find({ owner: req.user._id }).populate('videos').exec();
    res.status(200).json({ message: 'Playlists fetched successfully', playlists });
});

const getPlaylistById = asyncHandler(async (req, res) => {
    const playlist = await Playlist.findById(req.params.id).populate('videos').exec();
    res.status(200).json({ message: 'Playlist fetched successfully', playlist });
});

const updatePlaylistNameAndDescription = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(req.params.id, { name, description }, { new: true }).exec();    
    res.status(200).json({ message: 'Playlist updated successfully', playlist });
});

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const { videoId } = req.body;
    const playlist = await Playlist.findById(req.params.playlistId).exec();
    if (!playlist) {
        throw new apiError(404, 'Playlist not found');
    }
    playlist.videos.push(videoId);
    await playlist.save();
    res.status(200).json({ message: 'Video added to playlist successfully', playlist });
});

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const { videoId } = req.body;
    const playlist = await Playlist.findById(req.params.playlistId).exec();
    if (!playlist) {
        throw new apiError(404, 'Playlist not found');
    }
    playlist.videos = playlist.videos.filter(video => video.toString() !== videoId);
    await playlist.save();
    res.status(200).json({ message: 'Video removed from playlist successfully', playlist });
});

const deletePlaylist = asyncHandler(async (req, res) => {
    await Playlist.findByIdAndDelete(req.params.id).exec();
    res.status(200).json({ message: 'Playlist deleted successfully' });
});

const getUserPlaylists = asyncHandler(async (req, res) => {
    const playlists = await Playlist.find({ owner: req.params.userId }).populate('videos').exec();
    res.status(200).json({ message: 'User playlists fetched successfully', playlists });
});

export {
    createPlaylist,
    getPlaylists,
    getPlaylistById,
    updatePlaylistNameAndDescription,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    getUserPlaylists
}