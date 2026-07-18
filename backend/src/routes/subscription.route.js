import { Router } from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';

import {  createSubscription,
    getSubscriptions,
    getSubscriptionById,
    getSubscribers,
    getSubscriberById,
    deleteSubscription,
    toggleSubscription } from '../controllers/subscription.controller.js';

const router = Router();

router.route('/createSubscription').post(verifyJWT, createSubscription);
router.route('/getSubscriptions').get(verifyJWT, getSubscriptions);
router.route('/getSubscription/:id').get(verifyJWT, getSubscriptionById);
router.route('/getSubscribers').get(verifyJWT, getSubscribers);
router.route('/getSubscriber/:id').get(verifyJWT, getSubscriberById);
router.route('/deleteSubscription/:id').delete(verifyJWT, deleteSubscription);
router.route('/c/:channelId').post(verifyJWT, toggleSubscription);

export default router;