import router from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';
import { createTweet,
    editTweet,
    deleteTweet,
    getTweets,
    getTweetById } from '../controllers/tweet.controller.js';

const router = router();

router.route('/createTweet').post(verifyJWT, createTweet);
router.route('/editTweet/:id').put(verifyJWT, editTweet);
router.route('/deleteTweet/:id').delete(verifyJWT, deleteTweet);
router.route('/getTweets').get(verifyJWT, getTweets);
router.route('/getTweet/:id').get(verifyJWT, getTweetById);

export default router;