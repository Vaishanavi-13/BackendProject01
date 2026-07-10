import {Router} from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import {addVideo,
    deleteVideo,
    getVideos,
    getVideoById,
    viewVideo,
    views} from '../controllers/video.controller.js';

const router = router();

router.route('/addVideo').post(verifyJWT, addVideo);
router.route('/deleteVideo/:id').delete(verifyJWT, deleteVideo);
router.route('/getVideos').get(verifyJWT, getVideos);
router.route('/getVideo/:id').get(verifyJWT, getVideoById);
router.route('/viewVideo/:id').post(verifyJWT, viewVideo);
router.route('/views/:id').get(verifyJWT, views);

export default router;