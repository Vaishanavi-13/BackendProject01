import { Router } from 'express';
import { verifyJWT, optionalVerifyJWT } from '../middlewares/auth.middlewares.js';
import {
    createComment,
    getComments,
    getTweetComments,
    getCommentById,
    updateComment,
    deleteComment
} from '../controllers/comment.controller.js';

const router = Router();

router.route('/createComment').post(verifyJWT, createComment);
router.route('/getComments/:videoId').get(optionalVerifyJWT, getComments);
router.route('/getTweetComments/:tweetId').get(optionalVerifyJWT, getTweetComments);
router.route('/getComment/:id').get(optionalVerifyJWT, getCommentById);
router.route('/updateComment/:id').put(verifyJWT, updateComment);
router.route('/deleteComment/:id').delete(verifyJWT, deleteComment);

export default router;
