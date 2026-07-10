import router from 'express';
import { verifyJWT } from '../middlewares/auth.middlewares.js';
import { upload } from '../middlewares/multer.middlewares.js';

import {  createSubscription,
    getSubscriptions,
    getSubscriptionById,
    getSubscribers,
    getSubscriberById,
    deleteSubscription } from '../controllers/subscription.controller.js';

const router = router();

router.route('/createSubscription').post(verifyJWT, createSubscription);
router.route('/getSubscriptions').get(verifyJWT, getSubscriptions);
router.route('/getSubscription/:id').get(verifyJWT, getSubscriptionById);
router.route('/getSubscribers').get(verifyJWT, getSubscribers);
router.route('/getSubscriber/:id').get(verifyJWT, getSubscriberById);
router.route('/deleteSubscription/:id').delete(verifyJWT, deleteSubscription);

export default router;