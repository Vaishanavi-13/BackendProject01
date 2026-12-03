import asyncHandler from '../utils/asyncHandler.js';
import { Subscription } from '../models/subscription.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';

const createSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.body;
    const sunscriberId = req.user._id;

    const channel = await User.findById(channelId);
    if(!channel) throw new apiError(404, 'Channel not found');

    const subscription = await Subscription.create({
        subscriber: sunscriberId,
        channel: channelId
    })

    res
    .status(201)
    .json({
        statuscode : 201,
        message: 'Subscription created successfully',
        subscription
    })
})

const getSubscriptions = asyncHandler(async (req, res) => {

    const subscriptions = await Subscription.find({ subscriber: req.user._id }).populate('channel').exec();

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscriptions fetched successfully',
        subscriptions
    })
})

const getSubscriptionById = asyncHandler(async (req, res) => {

    const subscription = await Subscription.findById(req.params.id).populate('channel').exec();
    if(!subscription) throw new apiError(404, 'Subscription not found'); 

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscription fetched successfully',
        subscription
    })
});

const getSubscribers = asyncHandler(async (req, res) => {
    const subscribers = await Subscription.find({ channel: req.params.channelId || req.user._id }).populate('subscriber').exec();
    if(!subscribers) throw new apiError(404, 'Subscribers not found');

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscribers fetched successfully',
        subscribers
    })
})

const getSubscriberById = asyncHandler(async (req, res) => {
    const subscriber = await Subscription.findById(req.params.id).populate('subscriber').exec();
    if(!subscriber) throw new apiError(404, 'Subscriber not found');   
    
    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscriber fetched successfully',
        subscriber
    })
})


const deleteSubscription = asyncHandler(async (req, res) => {
    const subscription = await Subscription.findByIdAndDelete(req.params.id).exec();
    if(!subscription) throw new apiError(404, 'Subscription not found');

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscription deleted successfully'
    })
})

const toggleSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.params;
    const subscriberId = req.user._id;

    if (!channelId) throw new apiError(400, "Channel ID is required");

    const channel = await User.findById(channelId);
    if (!channel) throw new apiError(404, 'Channel not found');

    const existingSubscription = await Subscription.findOne({
        subscriber: subscriberId,
        channel: channelId
    });

    if (existingSubscription) {
        await Subscription.findByIdAndDelete(existingSubscription._id);
        return res.status(200).json({
            statuscode: 200,
            message: 'Unsubscribed successfully',
            subscribed: false
        });
    } else {
        await Subscription.create({
            subscriber: subscriberId,
            channel: channelId
        });
        return res.status(201).json({
            statuscode: 201,
            message: 'Subscribed successfully',
            subscribed: true
        });
    }
});


export {
    createSubscription,
    getSubscriptions,
    getSubscriptionById,
    getSubscribers,
    getSubscriberById,
    deleteSubscription,
    toggleSubscription
}
