const mongoose = require('mongoose');

const reportSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    issueType: {
        type: String,
        required: true,
        enum: ['Water Leak', 'Sewage Overflow', 'Contaminated Water', 'Low Pressure']
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    latitude: {
        type: Number,
        required: true
    },
    longitude: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: 'Reported',
        enum: ['Reported', 'Alert Triggered', 'In Progress', 'Resolved']
    },
    safetyScore: {
        type: Number,
        required: true
    },
    clusterId: {
        type: String,
        default: null
    },
    verifiedCount: {
        type: Number,
        default: 1
    }
}, {
    timestamps: true
});

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;
