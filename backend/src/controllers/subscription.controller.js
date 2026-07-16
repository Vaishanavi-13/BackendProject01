import asyncHandler from '../utils/asyncHandler.js';
import { Subscription } from '../models/subscription.model.js';
import { User } from '../models/user.model.js';
import apiError from '../utils/apiError.js';

const createSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.body;
    const sunscriberId = req.user._id;

    const channel = await user.findById(channelId);
    if(!channel) throw new apiError('Channel not found');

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
    if(!subscription) throw new apiError('Subscription not found'); 

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscription fetched successfully',
        subscription
    })
});

const getSubscribers = asyncHandler(async (req, res) => {
    const subscribers = await Subscription.find({ channel: req.params.channelId }).populate('subscriber').exec();   
    if(!subscribers) throw new apiError('Subscribers not found');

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
    if(!subscriber) throw new apiError('Subscriber not found');   
    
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
    if(!subscription) throw new apiError('Subscription not found');

    res
    .status(200)
    .json({
        statuscode : 200,
        message: 'Subscription deleted successfully'
    })
})


export {
    createSubscription,
    getSubscriptions,
    getSubscriptionById,
    getSubscribers,
    getSubscriberById,
    deleteSubscription
}
