import { Router } from 'express';
import { verifyJWT, optionalVerifyJWT } from '../middlewares/auth.middlewares.js';
import { createPlaylist,
    getPlaylists,
    getPlaylistById,
    updatePlaylistNameAndDescription,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    getUserPlaylists } from '../controllers/playlist.controller.js';

const router = Router();

router.route('/createPlaylist').post(verifyJWT, createPlaylist);
router.route('/getPlaylists').get(verifyJWT, getPlaylists);
router.route('/getPlaylist/:id').get(verifyJWT, getPlaylistById);
router.route('/updatePlaylist/:id').put(verifyJWT, updatePlaylistNameAndDescription);
router.route('/addVideoToPlaylist/:playlistId').post(verifyJWT, addVideoToPlaylist);
router.route('/removeVideoFromPlaylist/:playlistId').delete(verifyJWT, removeVideoFromPlaylist);
router.route('/deletePlaylist/:id').delete(verifyJWT, deletePlaylist);
router.route('/user/:userId').get(optionalVerifyJWT, getUserPlaylists);

export default router;