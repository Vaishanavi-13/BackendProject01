import { Router } from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { createTweet,
    editTweet,
    deleteTweet,
    getTweets,
    getTweetById,
    getUserTweets } from '../controllers/tweet.controller.js';

const router = Router();

router.route('/createTweet').post(verifyJWT, createTweet);
router.route('/editTweet/:id').put(verifyJWT, editTweet);
router.route('/deleteTweet/:id').delete(verifyJWT, deleteTweet);
router.route('/getTweets').get(verifyJWT, getTweets);
router.route('/getTweet/:id').get(verifyJWT, getTweetById);
router.route('/user/:userId').get(verifyJWT, getUserTweets);

export default router;