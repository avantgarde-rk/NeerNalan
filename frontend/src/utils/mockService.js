/* eslint-disable no-useless-escape */

const LOCAL_STORAGE_KEYS = {
    USERS: 'neernalan_users',
    REPORTS: 'neernalan_reports',
    CURRENT_USER: 'neernalan_current_user'
};

const INITIAL_REPORTS = [
    {
        id: 'rep-001',
        issueType: 'Water Leak',
        description: 'Large pipe burst near main junction.',
        latitude: 13.0827,
        longitude: 80.2707,
        status: 'Reported',
        safetyScore: 85,
        timestamp: new Date().toISOString(),
        clusterId: null,
        reporterId: 'user-001'
    },
    {
        id: 'rep-002',
        issueType: 'Sewage Overflow',
        description: 'Sewage leaking onto the street.',
        latitude: 13.0830,
        longitude: 80.2710,
        status: 'Alert Triggered',
        safetyScore: 20,
        timestamp: new Date().toISOString(),
        clusterId: 'cluster-001',
        reporterId: 'user-002'
    },
    {
        id: 'rep-003',
        issueType: 'Sewage Overflow',
        description: 'Bad smell and overflow.',
        latitude: 13.0829,
        longitude: 80.2711,
        status: 'Alert Triggered',
        safetyScore: 15,
        timestamp: new Date().toISOString(),
        clusterId: 'cluster-001',
        reporterId: 'user-003'
    },
    {
        id: 'rep-004',
        issueType: 'Sewage Overflow',
        description: 'Drain blocked causing overflow.',
        latitude: 13.0831,
        longitude: 80.2709,
        status: 'Alert Triggered',
        safetyScore: 25,
        timestamp: new Date().toISOString(),
        clusterId: 'cluster-001',
        reporterId: 'user-004'
    },
    {
        id: 'rep-005',
        issueType: 'Contaminated Water',
        description: 'Water is yellowish and smells.',
        latitude: 13.0600,
        longitude: 80.2400,
        status: 'In Progress',
        safetyScore: 40,
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        clusterId: null,
        reporterId: 'user-005'
    }
];

const INITIAL_USERS = [
    {
        id: 'admin-001',
        name: 'Municipal Admin',
        email: 'admin@neernalan.com',
        password: 'password123',
        role: 'admin',
        district: 'Chennai',
        ward: '10'
    },
    {
        id: 'user-001',
        name: 'Ravi Kumar',
        email: 'user@neernalan.com',
        password: 'password123',
        role: 'citizen',
        district: 'Chennai',
        ward: '10',
        points: 120,
        badges: ['Guardian', 'Early Adopter']
    }
];

// Initialize Storage if empty
const initializeStorage = () => {
    if (!localStorage.getItem(LOCAL_STORAGE_KEYS.USERS)) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(LOCAL_STORAGE_KEYS.REPORTS)) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.REPORTS, JSON.stringify(INITIAL_REPORTS));
    }
};

initializeStorage();

// Helper: Haversine distance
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

export const mockService = {
    login: async (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USERS));
                const user = users.find(u => u.email === email && u.password === password);
                if (user) {
                    const sessionUser = { ...user, token: 'mock-jwt-token' };
                    localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
                    resolve(sessionUser);
                } else if (email === 'admin@neernalan.com' && password === 'admin123') {
                    // Fallback for Admin
                    const adminUser = {
                        id: 'admin-001',
                        name: 'Municipal Admin',
                        email: 'admin@neernalan.com',
                        role: 'admin',
                        token: 'mock-admin-token'
                    };
                    localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(adminUser));
                    resolve(adminUser);
                } else {
                    reject(new Error('Invalid email or password'));
                }
            }, 800);
        });
    },

    register: async (userData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USERS));
                if (users.find(u => u.email === userData.email)) {
                    reject(new Error('User already exists'));
                    return;
                }
                const newUser = {
                    id: `user-${Date.now()}`,
                    ...userData,
                    role: 'citizen',
                    points: 10, // Sign up bonus
                    badges: ['New Joiner']
                };
                users.push(newUser);
                localStorage.setItem(LOCAL_STORAGE_KEYS.USERS, JSON.stringify(users));
                const sessionUser = { ...newUser, token: 'mock-jwt-token' };
                localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
                resolve(sessionUser);
            }, 800);
        });
    },

    logout: () => {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.CURRENT_USER);
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENT_USER));
    },

    getReports: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const reports = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.REPORTS));
                // Sort by new
                resolve(reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
            }, 500);
        });
    },

    createReport: async (reportData, userId) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const reports = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.REPORTS));

                // Simulate AI Analysis
                const safetyScore = Math.floor(Math.random() * (99 - 60 + 1)) + 60; // 60-99 score
                let aiTags = [];
                let priority = 'Normal';

                // Simulate realistic findings based on issue type
                if (reportData.issueType === 'Water Leak') {
                    aiTags = ['Active Spray', 'Pipe Corrosion', 'Large Puddle'];
                    if (safetyScore > 80) priority = 'High';
                } else if (reportData.issueType === 'Sewage Overflow') {
                    aiTags = ['Dark Water', 'Contaminants Visible', 'Blockage'];
                    priority = 'High';
                } else if (reportData.issueType === 'Contaminated Water') {
                    aiTags = ['Discoloration', 'Turbidity High', 'Sediment'];
                } else {
                    aiTags = ['Flow Rate Low', 'Pressure Gauge'];
                }

                const newReport = {
                    id: `rep-${Date.now()}`,
                    ...reportData,
                    status: 'Reported',
                    safetyScore,
                    priority,
                    aiTags,
                    timestamp: new Date().toISOString(),
                    clusterId: null,
                    reporterId: userId
                };

                // Triadic Verification Logic
                const nearbyReports = reports.filter(r => {
                    const dist = getDistanceFromLatLonInKm(newReport.latitude, newReport.longitude, r.latitude, r.longitude);
                    return dist <= 0.05; // 50 meters
                });

                // If 2 or more nearby exist (total 3 including this one), Cluster!
                if (nearbyReports.length >= 2) {
                    let clusterId = nearbyReports.find(r => r.clusterId)?.clusterId || `cluster-${Date.now()}`;
                    // Simulate Trust Score Calculation
                    const reporterTrustScore = Math.floor(Math.random() * (98 - 75 + 1)) + 75; // 75-98

                    newReport.clusterId = clusterId;
                    newReport.status = 'Alert Triggered';
                    newReport.priority = 'Critical'; // Upgrade priority if clustered
                    newReport.reporterTrustScore = reporterTrustScore;

                    // Update neighbors
                    nearbyReports.forEach(r => {
                        const index = reports.findIndex(rep => rep.id === r.id);
                        if (index !== -1) {
                            reports[index].clusterId = clusterId;
                            reports[index].reporterTrustScore = Math.min(100, (reports[index].reporterTrustScore || 80) + 5); // Boost trust
                            if (reports[index].status !== 'Resolved' && reports[index].status !== 'In Progress') {
                                reports[index].status = 'Alert Triggered';
                            }
                        }
                    });

                    // AUTO-ESCALATION LOGIC
                    // If cluster size is critical, trigger WhatsApp Alert
                    if (nearbyReports.length >= 2 || newReport.priority === 'Critical') {
                        newReport.autoEscalated = true;
                        newReport.waMessage = `URGENT ALERT: Sewage Overflow detected at Lat:${newReport.latitude.toFixed(4)}, Lng:${newReport.longitude.toFixed(4)}. Impact: Critical. Ticket #${newReport.id} created automatically.`;

                        // Log for Chatbot
                        const systemLogs = JSON.parse(localStorage.getItem('neernalan_system_logs') || '[]');
                        systemLogs.unshift({
                            id: Date.now(),
                            timestamp: new Date().toISOString(),
                            type: 'escalation',
                            message: `Critical Cluster detected. Auto-escalating Report #${newReport.id} to Pump Operator via WhatsApp.`
                        });
                        localStorage.setItem('neernalan_system_logs', JSON.stringify(systemLogs));
                    }
                } else if (nearbyReports.length > 0 && nearbyReports[0].clusterId) {
                    // Join existing cluster & mark as duplicate content logic potentially
                    newReport.clusterId = nearbyReports[0].clusterId;
                    newReport.status = 'Alert Triggered';
                    newReport.priority = 'Critical';
                    newReport.reporterTrustScore = 90; // High trust for corroborating existing issue
                    newReport.isDuplicate = true; // Mark as duplicate entry for same issue
                } else {
                    newReport.reporterTrustScore = Math.floor(Math.random() * (85 - 60 + 1)) + 60; // New unverified report has lower trust
                }

                reports.push(newReport);
                localStorage.setItem(LOCAL_STORAGE_KEYS.REPORTS, JSON.stringify(reports));

                // Award Points to User
                const users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USERS));
                const userIndex = users.findIndex(u => u.id === userId);
                if (userIndex !== -1) {
                    users[userIndex].points = (users[userIndex].points || 0) + 50; // Award 50 points
                    // Check for badges
                    if (users[userIndex].points > 200 && !users[userIndex].badges?.includes('Top Reporter')) {
                        users[userIndex].badges = [...(users[userIndex].badges || []), 'Top Reporter'];
                    }
                    localStorage.setItem(LOCAL_STORAGE_KEYS.USERS, JSON.stringify(users));

                    // Update current user session if it matches
                    const currentUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENT_USER));
                    if (currentUser && currentUser.id === userId) {
                        currentUser.points = users[userIndex].points;
                        currentUser.badges = users[userIndex].badges;
                        localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
                    }
                }

                resolve(newReport);
            }, 2500); // Simulate AI processing time
        });
    },

    updateReportStatus: async (reportId, status) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const reports = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.REPORTS));
                const index = reports.findIndex(r => r.id === reportId);
                if (index !== -1) {
                    reports[index].status = status;
                    localStorage.setItem(LOCAL_STORAGE_KEYS.REPORTS, JSON.stringify(reports));
                    resolve(reports[index]);
                }
            }, 500);
        });
    },

    getSystemLogs: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const logs = JSON.parse(localStorage.getItem('neernalan_system_logs') || '[]');
                resolve(logs);
            }, 300);
        });
    }
};
