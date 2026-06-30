const Razorpay = require('razorpay');
require('dotenv').config();

let _instance = null;

Object.defineProperty(exports, 'instance', {
    get: () => {
        if (!_instance) {
            _instance = new Razorpay({
                key_id: process.env.RAZORPAY_KEY,
                key_secret: process.env.RAZORPAY_SECRET
            });
        }
        return _instance;
    }
});