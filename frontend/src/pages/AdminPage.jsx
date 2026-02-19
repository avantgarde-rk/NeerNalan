import { useState, useEffect, useContext } from 'react';
import { mockService } from '../utils/mockService';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MessageCircle, RefreshCw, BarChart, Bell, AlertTriangle, Locate, Bot, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null);
    const [systemLogs, setSystemLogs] = useState([]);
    const [showChatbot, setShowChatbot] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            const logs = await mockService.getSystemLogs();
            setSystemLogs(logs);
        };
        fetchLogs();
        const interval = setInterval(fetchLogs, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // For demo purposes, we allow access to admin page even if not explicitly admin role
        // In production, uncomment the check below:
        /*
        if (!user || user.role !== 'admin') {
            navigate('/login');
        } else {
            fetchReports();
        }
        */
        fetchReports();
    }, [user, navigate]);

    const fetchReports = async () => {
        try {
            const data = await mockService.getReports();
            // Sort by priority (Critical > High > Normal)
            const priorityOrder = { 'Critical': 3, 'High': 2, 'Normal': 1 };
            data.sort((a, b) => (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0));
            setReports(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await mockService.updateReportStatus(id, status);

            // Simulation: WhatsApp Notification
            if (status === 'In Progress' || status === 'Resolved') {
                setNotification(`Escalation Sent: WhatsApp alert triggered for Report #${id}`);
                setTimeout(() => setNotification(null), 3000);
            }

            fetchReports();
        } catch (error) {
            console.error(error);
        }
    };

    const getStatusBadgeStyle = (status) => {
        switch (status) {
            case 'Resolved': return { backgroundColor: '#22c55e', color: 'white' }; // green-500
            case 'In Progress': return { backgroundColor: '#2563eb', color: 'white' }; // blue-600
            case 'Alert Triggered': return { backgroundColor: '#dc2626', color: 'white' }; // red-600
            default: return { backgroundColor: '#eab308', color: 'white' }; // yellow-500
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen font-sans">
            <div className="container mx-auto px-6 py-10">
                <div className="flex justify-between items-center mb-10">
                    <h1 className="text-4xl font-bold text-deepBlue flex items-center">
                        <ShieldCheck className="mr-3 w-10 h-10 text-blue-800" />
                        Municipal Command Center
                    </h1>
                    <div className="flex space-x-4">
                        <div className="bg-white px-6 py-2 rounded-full shadow-sm flex items-center">
                            <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                            <span className="text-sm font-bold text-gray-600">System Online</span>
                        </div>
                    </div>
                </div>

                {/* Simulated Notification Toast */}
                <AnimatePresence>
                    {notification && (
                        <motion.div
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -50 }}
                            className="fixed top-24 right-6 bg-blue-600 text-white px-8 py-6 rounded-xl shadow-2xl z-[9999] flex items-center border-l-8 border-blue-800"
                        >
                            <Bell className="mr-4 w-8 h-8 animate-bounce" />
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">System Alert</span>
                                <span className="font-medium text-white/90">{notification}</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Analytics Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-wider">Avg Response Time</h3>
                            <BarChart className="text-blue-500 w-5 h-5" />
                        </div>
                        <p className="text-4xl font-bold text-gray-800">45 <span className="text-sm text-gray-400 font-normal">mins</span></p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-wider">Unresolved Clusters</h3>
                            <AlertTriangle className="text-red-500 w-5 h-5" />
                        </div>
                        <p className="text-4xl font-bold text-gray-800">{reports.filter(r => r.status === 'Alert Triggered').length}</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-wider">Community Score</h3>
                            <ShieldCheck className="text-green-500 w-5 h-5" />
                        </div>
                        <p className="text-4xl font-bold text-gray-800">8.9 <span className="text-sm text-gray-400 font-normal">/ 10</span></p>
                    </div>
                </div>

                {/* Report Management */}
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100">
                    <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h2 className="font-bold text-lg text-gray-700">Recent Incidents</h2>
                        <button className="text-blue-600 text-sm font-bold hover:underline">Export Data</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full leading-normal">
                            <thead>
                                <tr>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Issue Type</th>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Coordinates</th>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Current Status</th>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                        Priority & Score
                                    </th>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                        AI Detected Signs
                                    </th>
                                    <th className="px-8 py-4 bg-white border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reports.map((report) => (
                                    <tr key={report.id} className={`hover:bg-gray-50 transition ${report.status === 'Alert Triggered' ? 'bg-red-50/30' : ''}`}>
                                        <td className="px-8 py-5 border-b border-gray-100">
                                            <div className="flex items-center">
                                                <div className="ml-0">
                                                    <p className="text-gray-900 font-bold text-sm tracking-wide">{report.issueType}</p>
                                                    <p className="text-gray-400 text-xs mt-1">{new Date(report.timestamp).toLocaleDateString()}</p>
                                                    <p className="text-gray-500 text-xs mt-1 italic">
                                                        {report.address || 'Address not available'}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 border-b border-gray-100 text-sm font-mono text-gray-500">
                                            {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                                        </td>
                                        <td className="px-8 py-5 border-b border-gray-100">
                                            <span
                                                className={`relative inline-block px-3 py-1 font-bold leading-tight rounded-full text-xs shadow-md ${report.status === 'Alert Triggered' ? 'animate-pulse' : ''}`}
                                                style={getStatusBadgeStyle(report.status)}
                                            >
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200">
                                            <div>
                                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${report.priority === 'Critical' ? 'bg-red-600 text-white' :
                                                    report.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-blue-50 text-blue-800'
                                                    }`}>
                                                    {report.priority || 'Normal'}
                                                </span>
                                                <div className="mt-2 text-xs text-gray-500 font-bold">Score: {report.safetyScore}%</div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200">
                                            <div className="flex flex-wrap gap-1">
                                                {report.aiTags && report.aiTags.map((tag, i) => (
                                                    <span key={i} className="text-[10px] bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded text-gray-600">
                                                        {tag}
                                                    </span>
                                                ))}
                                                {(!report.aiTags || report.aiTags.length === 0) && <span className="text-gray-400 text-xs">-</span>}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 border-b border-gray-100">
                                            <div className="flex space-x-3">
                                                {report.status !== 'In Progress' && report.status !== 'Resolved' && (
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => updateStatus(report.id, 'In Progress')}
                                                        className="font-bold py-2 px-4 rounded-lg text-xs flex items-center shadow-md hover:shadow-lg transition opacity-100"
                                                        style={{ backgroundColor: '#2563eb', color: 'white' }}
                                                    >
                                                        <MessageCircle className="w-3 h-3 mr-1.5" /> Escalate
                                                    </motion.button>
                                                )}
                                                {report.status === 'In Progress' && (
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => updateStatus(report.id, 'Resolved')}
                                                        className="font-bold py-2 px-4 rounded-lg text-xs flex items-center shadow-md hover:shadow-lg transition opacity-100"
                                                        style={{ backgroundColor: '#15803d', color: 'white' }} // green-700
                                                    >
                                                        <RefreshCw className="w-3 h-3 mr-1.5" /> Mark Resolved
                                                    </motion.button>
                                                )}
                                                {report.status === 'Resolved' && (
                                                    <button
                                                        disabled
                                                        className="font-bold py-2 px-4 rounded-lg text-xs flex items-center cursor-default shadow-sm opacity-90"
                                                        style={{ backgroundColor: '#22c55e', color: 'white' }} // green-500
                                                    >
                                                        <ShieldCheck className="w-3 h-3 mr-1.5" /> Resolved
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* AI Chatbot Widget */}
                <div className="fixed bottom-6 right-6 flex flex-col items-end z-[50]">
                    <AnimatePresence>
                        {showChatbot && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="w-96 bg-white rounded-t-xl rounded-bl-xl shadow-2xl border border-gray-200 overflow-hidden mb-4"
                            >
                                <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
                                    <div className="flex items-center text-white">
                                        <div className="bg-blue-500 p-1.5 rounded-lg mr-3">
                                            <Bot className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-sm">Pump Ops AI Agent</h3>
                                            <div className="flex items-center text-[10px] text-green-400 font-mono">
                                                <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                                                ONLINE • v2.1
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setShowChatbot(false)} className="text-gray-400 hover:text-white">
                                        <ChevronDown className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col space-y-3">
                                    <div className="flex justify-start">
                                        <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-xs text-gray-600 shadow-sm">
                                            Hello Admin. I am monitoring 42 sensors and crowd-sourced reports for anomalies.
                                        </div>
                                    </div>

                                    {systemLogs.map((log) => (
                                        <motion.div
                                            key={log.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`flex ${log.type === 'escalation' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`p-3 rounded-2xl max-w-[90%] text-xs shadow-sm ${log.type === 'escalation'
                                                    ? 'bg-red-50 border border-red-200 text-red-800 rounded-tr-none'
                                                    : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none'
                                                }`}>
                                                {log.type === 'escalation' && (
                                                    <div className="flex items-center mb-1 text-red-600 font-bold text-[10px] uppercase tracking-wider">
                                                        <Zap className="w-3 h-3 mr-1" /> Auto-Action Triggered
                                                    </div>
                                                )}
                                                {log.message}
                                                <div className="mt-1 text-[10px] opacity-60 text-right">
                                                    {new Date(log.timestamp).toLocaleTimeString()}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {systemLogs.length === 0 && (
                                        <div className="text-center py-10 text-gray-400 text-xs italic">
                                            No critical anomalies detected recently.
                                        </div>
                                    )}
                                </div>
                                <div className="bg-gray-100 p-3 text-[10px] text-center text-gray-500 border-t border-gray-200">
                                    Connection secured via WhatsApp Business API
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!showChatbot && (
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setShowChatbot(true)}
                            className="bg-slate-800 p-4 rounded-full shadow-lg text-white relative group"
                        >
                            <Bot className="w-6 h-6" />
                            {systemLogs.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-800">
                                    {systemLogs.length}
                                </span>
                            )}
                        </motion.button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
