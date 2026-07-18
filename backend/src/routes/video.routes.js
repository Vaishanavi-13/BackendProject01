import { Router } from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import { addVideo,
    deleteVideo,
    getVideos,
    getVideoById,
    viewVideo,
    views,
    getUserVideos} from '../controllers/video.controller.js';

const router = Router();

router.route('/addVideo').post(verifyJWT, upload.fields([
    {
        name: 'video',
        maxCount: 1
    },
    {
        name: 'thumbnail',
        maxCount: 1
    }
]), addVideo);
router.route('/deleteVideo/:id').delete(verifyJWT, deleteVideo);
router.route('/getVideos').get( getVideos);
router.route('/getVideo/:id').get(getVideoById);
router.route('/viewVideo/:id').post(verifyJWT, viewVideo);
router.route('/views/:id').get(verifyJWT, views);
router.route('/user/:userId').get(verifyJWT, getUserVideos);

export default router;