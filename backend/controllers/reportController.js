const asyncHandler = require('express-async-handler');
const Report = require('../models/Report');

// Haversine formula for distance
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

// @desc    Create new report
// @route   POST /api/reports
// @access  Private
const createReport = asyncHandler(async (req, res) => {
    const { issueType, description, latitude, longitude, image } = req.body;

    // 1. Simulate AI Safety Score (0-100)
    // 80-100 Safe, 50-79 Moderate, 0-49 High Risk
    // Let's randomize it but weight it based on issue type maybe?
    // For now purely random
    const safetyScore = Math.floor(Math.random() * 101);

    // 2. Create Report
    let report = await Report.create({
        user: req.user._id,
        issueType,
        image,
        description,
        latitude,
        longitude,
        safetyScore,
        status: 'Reported'
    });

    // 3. Triadic Verification Logic
    // Find reports within 50 meters (0.05 km)
    // In a real app, use geospatial queries ($near). For simplicity/local, verify in JS.
    const allReports = await Report.find({});

    let nearbyReports = [];
    for (let r of allReports) {
        if (r._id.toString() === report._id.toString()) continue;

        const dist = getDistanceFromLatLonInKm(latitude, longitude, r.latitude, r.longitude);
        if (dist <= 0.05) {
            nearbyReports.push(r);
        }
    }

    if (nearbyReports.length >= 2) {
        // We have at least 3 reports (current + 2 verified nearby)
        // Check if they already have a cluster ID
        let clusterId = nearbyReports[0].clusterId;

        if (!clusterId) {
            clusterId = `cluster-${Date.now()}`;
        }

        // Update current report
        report.status = 'Alert Triggered';
        report.clusterId = clusterId;
        report = await report.save();

        // Update neighbors
        for (let r of nearbyReports) {
            if (r.status !== 'In Progress' && r.status !== 'Resolved') {
                r.status = 'Alert Triggered';
            }
            r.clusterId = clusterId;
            await r.save();
        }
    } else if (nearbyReports.length > 0 && nearbyReports[0].clusterId) {
        // Evaluate if we join an existing cluster even if < 2 neighbors? 
        // Logic says "If 3 reports occur... create cluster".
        // If there's already a cluster, we should probably join it.
        const existingClusterId = nearbyReports[0].clusterId;
        report.clusterId = existingClusterId;
        report.status = 'Alert Triggered'; // Assume cluster is already triggered
        report = await report.save();
    }

    res.status(201).json(report);
});

// @desc    Get all reports
// @route   GET /api/reports
// @access  Public
const getReports = asyncHandler(async (req, res) => {
    const reports = await Report.find({}).populate('user', 'name');
    res.json(reports);
});

// @desc    Update report status
// @route   PUT /api/reports/:id
// @access  Private/Admin
const updateReportStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const report = await Report.findById(req.params.id);

    if (report) {
        report.status = status;
        const updatedReport = await report.save();
        res.json(updatedReport);
    } else {
        res.status(404);
        throw new Error('Report not found');
    }
});

module.exports = {
    createReport,
    getReports,
    updateReportStatus
};
