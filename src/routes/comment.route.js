import router from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import { createComment,
    getComments,
    getCommentById,
    updateComment,
    deleteComment } from '../controllers/comment.controller.js';
    
const router = router();

router.route('/createComment').post(verifyJWT, createComment);
router.route('/getComments').get(verifyJWT, getComments);
router.route('/getComment/:id').get(verifyJWT, getCommentById);
router.route('/updateComment/:id').put(verifyJWT, updateComment);
router.route('/deleteComment/:id').delete(verifyJWT, deleteComment);

export default router;
