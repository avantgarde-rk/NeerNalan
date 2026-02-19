import { useState, useEffect, useContext } from 'react';
import { mockService } from '../utils/mockService';
import AuthContext from '../context/AuthContext';
import { MapContainer, TileLayer, Circle, Popup, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { AlertCircle, CheckCircle, Clock, Map, TrendingUp, Locate, Award, Star, User } from 'lucide-react';
import { motion } from 'framer-motion';

// Fix Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

// Custom Marker Icons Logic
const createCustomIcon = (status) => {
    let className = 'custom-marker ';
    if (status === 'Reported') className += 'marker-reported';
    else if (status === 'Alert Triggered') className += 'marker-alert';
    else if (status === 'In Progress') className += 'marker-progress';
    else if (status === 'Resolved') className += 'marker-resolved';
    else className += 'bg-gray-400';

    return L.divIcon({
        className: 'leaflet-div-icon',
        html: `<div class="${className}" style="width: 24px; height: 24px;"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

const DashboardPage = () => {
    const { user } = useContext(AuthContext);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [clusters, setClusters] = useState([]);
    const [activeTab, setActiveTab] = useState('all'); // 'all' or 'mine'
    const [showPredictions, setShowPredictions] = useState(false);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await mockService.getReports();
                setReports(data);

                // Identify clusters
                const uniqueClusters = [...new Set(data.filter(r => r.clusterId).map(r => r.clusterId))];
                setClusters(uniqueClusters);

                setLoading(false);
            } catch (error) {
                console.error("Error fetching reports", error);
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const userReports = reports.filter(r => r.reporterId === user?.id);
    const displayedReports = activeTab === 'mine' ? userReports : reports;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Reported': return 'text-yellow-600 bg-yellow-100';
            case 'Alert Triggered': return 'text-red-600 bg-red-100';
            case 'In Progress': return 'text-blue-600 bg-blue-100';
            case 'Resolved': return 'text-green-600 bg-green-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    const getMapColor = (status) => {
        if (status === 'Reported') return '#EAB308'; // yellow
        if (status === 'Alert Triggered') return '#DC2626'; // red
        if (status === 'In Progress') return '#3B82F6'; // blue
        if (status === 'Resolved') return '#16A34A'; // green
        return '#9CA3AF';
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-10">
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-deepBlue">Live Situation Room</h1>
                        <p className="text-gray-500 mt-1">Real-time monitoring of civic issues across Tamil Nadu.</p>
                    </div>
                    {user && (
                        <div className="flex bg-white p-1 rounded-lg border border-gray-200">
                            <button
                                onClick={() => setActiveTab('all')}
                                className={`px-4 py-2 text-sm font-bold rounded-md transition ${activeTab === 'all' ? 'bg-deepBlue text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Community
                            </button>
                            <button
                                onClick={() => setActiveTab('mine')}
                                className={`px-4 py-2 text-sm font-bold rounded-md transition ${activeTab === 'mine' ? 'bg-deepBlue text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                My Reports ({userReports.length})
                            </button>
                        </div>
                    )}
                    <button
                        onClick={() => setShowPredictions(!showPredictions)}
                        className={`ml-4 px-4 py-2 text-sm font-bold rounded-md transition border flex items-center ${showPredictions ? 'bg-red-50 border-red-200 text-red-600 shadow-inner' : 'bg-white border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-200'}`}
                    >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        {showPredictions ? 'Hide Predictions' : 'Predict Failures'}
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-4 rounded-full bg-blue-50 text-blue-600 mr-4">
                            <Map className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">Total Reports</p>
                            <p className="text-3xl font-bold text-gray-800">{reports.length}</p>
                        </div>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-4 rounded-full bg-red-50 text-red-600 mr-4 animate-pulse">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">Active Clusters</p>
                            <p className="text-3xl font-bold text-gray-800">{clusters.length}</p>
                        </div>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-4 rounded-full bg-yellow-50 text-yellow-600 mr-4">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">Pending Action</p>
                            <p className="text-3xl font-bold text-gray-800">{reports.filter(r => r.status !== 'Resolved').length}</p>
                        </div>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-4 rounded-full bg-green-50 text-green-600 mr-4">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">Resolved</p>
                            <p className="text-3xl font-bold text-gray-800">{reports.filter(r => r.status === 'Resolved').length}</p>
                        </div>
                    </motion.div>
                </div>

                {/* Map Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div className="lg:col-span-2 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 h-[600px] relative overflow-hidden">
                        <div className="absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur px-3 py-1 rounded shadow text-xs font-bold text-gray-500 uppercase">
                            Live Heatmap
                        </div>
                        <MapContainer center={[13.0827, 80.2707]} zoom={13} scrollWheelZoom={false} className="h-full w-full rounded-xl z-0">
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            {displayedReports.map((report) => (
                                <Marker
                                    key={report.id}
                                    position={[report.latitude, report.longitude]}
                                    icon={createCustomIcon(report.status)}
                                >
                                    <Popup className="custom-popup">
                                        <div className="p-2 min-w-[200px]">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="font-bold text-gray-800">{report.issueType}</h3>
                                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getStatusColor(report.status)}`}>
                                                    {report.status}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 text-sm mb-3 leading-snug">{report.description}</p>

                                            {/* Report Details */}
                                            <div className="space-y-1 border-t border-gray-100 pt-2 mb-2">
                                                <div className="flex justify-between text-xs">
                                                    <span className="text-gray-400">Time</span>
                                                    <span className="font-mono">{new Date(report.timestamp).toLocaleTimeString()}</span>
                                                </div>
                                                <div className="flex justify-between text-xs">
                                                    <span className="text-gray-400">Safety Score</span>
                                                    <span className={`font-bold ${report.safetyScore > 70 ? 'text-green-600' : 'text-red-500'}`}>{report.safetyScore}/100</span>
                                                </div>
                                            </div>

                                            {/* Action Buttons for Field Workers */}
                                            {(user?.role === 'admin' || user?.role === 'worker' || true) && (
                                                <div className="flex space-x-2 mt-2">
                                                    <button className="flex-1 bg-blue-600 text-white text-xs font-bold py-1.5 rounded hover:bg-blue-700 transition">
                                                        Verify
                                                    </button>
                                                    <button className="flex-1 bg-green-600 text-white text-xs font-bold py-1.5 rounded hover:bg-green-700 transition">
                                                        Update
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}

                            {/* Predictive Failure Zones */}
                            {showPredictions && (
                                <>
                                    <Circle
                                        center={[13.0457, 80.2000]}
                                        radius={800}
                                        pathOptions={{ color: 'transparent', fillColor: '#EF4444', fillOpacity: 0.2 }}
                                    >
                                        <Popup>
                                            <div className="font-bold text-red-600">High Risk Zone Detected</div>
                                            <div className="text-xs text-gray-600">Historical data predicts 85% chance of pipe failure here in next 48h.</div>
                                        </Popup>
                                    </Circle>
                                    <Circle
                                        center={[13.0900, 80.2500]}
                                        radius={600}
                                        pathOptions={{ color: 'transparent', fillColor: '#F59E0B', fillOpacity: 0.2 }}
                                    >
                                        <Popup>
                                            <div className="font-bold text-yellow-600">Medium Risk Zone</div>
                                            <div className="text-xs text-gray-600">Pressure fluctuations detected. Maintenance recommended.</div>
                                        </Popup>
                                    </Circle>
                                </>
                            )}
                        </MapContainer>
                    </div>

                    <div className="grid grid-rows-[auto_1fr] gap-6 h-[600px]">
                        {/* User Profile Card */}
                        {user && (
                            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Award className="w-24 h-24" />
                                </div>
                                <div className="relative z-10 flex items-center mb-4">
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 backdrop-blur-sm border border-white/30">
                                        <User className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg leading-tight">{user.name}</h3>
                                        <p className="text-blue-100 text-xs">Citizen Hero • Level {Math.floor((user.points || 0) / 100) + 1}</p>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center bg-white/10 rounded-xl p-3 mb-4 backdrop-blur-sm">
                                    <div className="text-center">
                                        <p className="text-xs text-blue-200">Total Points</p>
                                        <p className="text-2xl font-bold">{user.points || 0}</p>
                                    </div>
                                    <div className="h-8 w-px bg-white/20"></div>
                                    <div className="text-center">
                                        <p className="text-xs text-blue-200">Rank</p>
                                        <p className="text-2xl font-bold">#{Math.floor(Math.random() * 50) + 1}</p>
                                    </div>
                                    <div className="h-8 w-px bg-white/20"></div>
                                    <div className="text-center">
                                        <p className="text-xs text-blue-200">Badges</p>
                                        <p className="text-2xl font-bold">{user.badges?.length || 0}</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-blue-200 mb-2 font-bold uppercase tracking-wider">Latest Badges</p>
                                    <div className="flex flex-wrap gap-2">
                                        {user.badges?.map((badge, index) => (
                                            <span key={index} className="bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-1 rounded-full flex items-center shadow-sm">
                                                <Star className="w-3 h-3 mr-1 fill-yellow-700" /> {badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Feed Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h3 className="font-bold text-deepBlue text-lg">Report Feed</h3>
                                <button className="text-aqua text-sm font-bold hover:underline">View All</button>
                            </div>
                            <div className="overflow-y-auto flex-grow p-4 space-y-4 custom-scrollbar">
                                {displayedReports.map((report) => (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        key={report.id}
                                        className="p-4 rounded-xl border border-gray-50 bg-gray-50 hover:bg-white hover:shadow-md transition cursor-pointer"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <span className={`text-xs font-bold px-2 py-1 rounded ${report.issueType === 'Water Leak' ? 'bg-blue-100 text-blue-700' :
                                                report.issueType === 'Sewage Overflow' ? 'bg-orange-100 text-orange-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                {report.issueType}
                                            </span>
                                            <span className="text-xs text-gray-400">{new Date(report.timestamp).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-gray-800 text-sm font-medium mb-1 line-clamp-2">{report.description}</p>
                                        <div className="flex items-center text-xs text-gray-400 mt-2">
                                            <Map className="w-3 h-3 mr-1" />
                                            <span>Ward {user?.ward || '10'}, {user?.district || 'Chennai'}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
