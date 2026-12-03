import { Router } from 'express';
import { verifyJWT, optionalVerifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import {
    addVideo,
    deleteVideo,
    getVideos,
    getVideoById,
    viewVideo,
    views,
    getUserVideos
} from '../controllers/video.controller.js';

const router = Router();

router.route('/addVideo').post(verifyJWT, upload.fields([
    {
        name: 'video',
        maxCount: 1
    },
    {
        name: 'videoFile',
        maxCount: 1
    },
    {
        name: 'thumbnail',
        maxCount: 1
    }
]), addVideo);
router.route('/deleteVideo/:id').delete(verifyJWT, deleteVideo);
router.route('/getVideos').get(getVideos);
router.route('/getVideo/:id').get(optionalVerifyJWT, getVideoById);
router.route('/viewVideo/:id').post(optionalVerifyJWT, viewVideo);
router.route('/views/:id').get(optionalVerifyJWT, views).patch(optionalVerifyJWT, views);
router.route('/user/:userId').get(optionalVerifyJWT, getUserVideos);

export default router;