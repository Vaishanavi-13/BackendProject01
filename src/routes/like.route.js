import {Router} from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import {  createLike,
    getLikes,
    getLikeById,
    deleteLike } from '../controllers/like.controller.js';

const router = Router();

router.route('/createLike/:videoId/:commentId/:tweetId').post(verifyJWT, createLike);
router.route('/getLikes').get(verifyJWT, getLikes);
router.route('/getLike/:id').get(verifyJWT, getLikeById);
router.route('/deleteLike/:id').delete(verifyJWT, deleteLike);

export default router;