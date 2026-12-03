import { Router } from 'express';
import { verifyJWT, optionalVerifyJWT } from '../middlewares/auth.middlewares.js';
import {
    createTweet,
    editTweet,
    deleteTweet,
    getTweets,
    getTweetById,
    getUserTweets
} from '../controllers/tweet.controller.js';

const router = Router();

router.route('/createTweet').post(verifyJWT, createTweet);
router.route('/editTweet/:id').put(verifyJWT, editTweet);
router.route('/deleteTweet/:id').delete(verifyJWT, deleteTweet);
router.route('/getTweets').get(optionalVerifyJWT, getTweets);
router.route('/getTweet/:id').get(optionalVerifyJWT, getTweetById);
router.route('/user/:userId').get(optionalVerifyJWT, getUserTweets);

export default router;