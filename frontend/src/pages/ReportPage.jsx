import { useState, useContext, useEffect } from 'react';
import { mockService } from '../utils/mockService';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, Send, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReportPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [issueType, setIssueType] = useState('Water Leak');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [fileType, setFileType] = useState('image'); // 'image' or 'video'
    const [location, setLocation] = useState({ lat: null, lng: null, address: '' });
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null); // { score, status, message }

    const [analysisStep, setAnalysisStep] = useState(0); // 0: none, 1: uploading, 2: analyzing, 3: done

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
        getLocation();
    }, [user, navigate]);

    const getLocation = () => {
        setLoadingLocation(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;

                    // Simulate Reverse Geocoding
                    // In a real app, use Google Maps or OpenStreetMap API
                    let address = "Fetching address...";
                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
                        const data = await response.json();
                        address = data.display_name || "Unknown Location";
                    } catch (e) {
                        address = "12, Gandhi Market Rd, T. Nagar, Chennai, Tamil Nadu 600017"; // Fallback demo address
                    }

                    setLocation({
                        lat: lat,
                        lng: lng,
                        address: address
                    });
                    setLoadingLocation(false);
                },
                (error) => {
                    console.error("Error getting location:", error);
                    setLoadingLocation(false);
                    // Default to Chennai coordinates for demo if geolocation fails/denied
                    setLocation({ lat: 13.0827, lng: 80.2707, address: 'Chennai Central, Tamil Nadu (Default)' });
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
            setLoadingLocation(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const isVideo = file.type.startsWith('video');
            setFileType(isVideo ? 'video' : 'image');

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAnalysisStep(1);

        // Simulate steps
        setTimeout(() => setAnalysisStep(2), 1000);

        try {
            const reportData = {
                issueType,
                description,
                latitude: location.lat,
                longitude: location.lng,
                address: location.address,
                image: preview || 'https://via.placeholder.com/300', // Send base64
            };

            const data = await mockService.createReport(reportData, user.id);

            setTimeout(() => {
                setAnalysisStep(3);
                setResult(data);
                setLoading(false);
            }, 3000); // Wait for simulation

        } catch (error) {
            console.error(error);
            setLoading(false);
            setAnalysisStep(0);
            alert('Error submitting report. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden relative">

                {/* Header */}
                <div className="bg-deepBlue p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <AlertTriangle className="w-32 h-32" />
                    </div>
                    <h2 className="text-3xl font-bold relative z-10">Report Issue</h2>
                    <p className="text-blue-200 relative z-10 mt-2">Help verify water risks in your community.</p>
                </div>

                <div className="p-8">
                    <AnimatePresence mode="wait">
                        {analysisStep === 0 && (
                            <motion.form
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                onSubmit={handleSubmit} className="space-y-8"
                            >
                                {/* Issue Type */}
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 text-lg">Select Issue Type</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {['Water Leak', 'Sewage Overflow', 'Contaminated Water', 'Low Pressure'].map((type) => (
                                            <motion.div
                                                whileTap={{ scale: 0.95 }}
                                                key={type}
                                                onClick={() => setIssueType(type)}
                                                className={`cursor-pointer p-4 rounded-xl border-2 text-center transition-all ${issueType === type ? 'border-aqua bg-blue-50 text-deepBlue font-bold shadow-md' : 'border-gray-100 hover:border-gray-300 text-gray-500'}`}
                                            >
                                                {type}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Media Upload */}
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 text-lg">Evidence (Photo or Video)</label>
                                    <div className="relative group">
                                        <label className="flex flex-col items-center justify-center w-full h-56 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer bg-gray-50 hover:bg-blue-50 transition-colors">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                {preview ? (
                                                    fileType === 'video' ? (
                                                        <video src={preview} controls className="h-48 w-full object-cover rounded-xl" />
                                                    ) : (
                                                        <img src={preview} alt="Preview" className="h-48 w-full object-cover rounded-xl" />
                                                    )
                                                ) : (
                                                    <div className="text-center p-4">
                                                        <div className="bg-white p-4 rounded-full shadow-md mb-3 inline-block">
                                                            <Camera className="w-8 h-8 text-aqua" />
                                                        </div>
                                                        <p className="mb-1 text-sm text-gray-500 font-semibold">Click to upload photo or video</p>
                                                        <p className="text-xs text-gray-400">JPG, PNG, MP4 (Max 10MB)</p>
                                                    </div>
                                                )}
                                            </div>
                                            <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} required={!preview} />
                                        </label>
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 text-lg">Location</label>
                                    <div className="flex items-center text-gray-600 bg-gray-100 p-4 rounded-xl border border-gray-200">
                                        <div className="bg-white p-2 rounded-full mr-3 shadow-sm">
                                            <MapPin className="text-red-500 w-5 h-5" />
                                        </div>
                                        <span className="font-mono text-sm block">
                                            {location.lat ? (
                                                <>
                                                    <div className="font-bold text-gray-800 mb-1">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</div>
                                                    <div className="text-gray-500 text-xs break-words leading-tight">{location.address}</div>
                                                </>
                                            ) : 'Location not found'}
                                        </span>
                                    </div>
                                    <p className="text-red-500 text-xs font-bold mt-2 animate-pulse flex items-center">
                                        * Allow GPS access for automatic high-precision tagging.
                                    </p>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 text-lg">Description</label>
                                    <textarea
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-aqua transition-shadow bg-gray-50 focus:bg-white"
                                        rows="3"
                                        placeholder="Describe the severity..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    ></textarea>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full bg-deepBlue text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-lg"
                                >
                                    <Send className="mr-2 w-5 h-5" /> Submit & Analyze
                                </motion.button>
                            </motion.form>
                        )}

                        {/* Analysis Steps */}
                        {(analysisStep === 1 || analysisStep === 2) && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-20 text-center"
                            >
                                <div className="relative w-32 h-32 mb-8">
                                    <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                                    <div className="absolute inset-0 border-4 border-aqua rounded-full border-t-transparent animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Loader2 className="w-12 h-12 text-aqua" />
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-deepBlue mb-2">
                                    {analysisStep === 1 ? 'Uploading Evidence...' : 'AI Analyzing Visual Patterns...'}
                                </h3>
                                <p className="text-gray-500">
                                    {analysisStep === 1 ? 'Encrypting and tagging location...' : 'Detecting visible leaks, pipe damage, and flow anomalies...'}
                                </p>
                            </motion.div>
                        )}

                        {/* Result */}
                        {analysisStep === 3 && result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                className="text-center py-10"
                            >
                                <motion.div
                                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <CheckCircle className="w-12 h-12 text-green-600" />
                                </motion.div>

                                <h2 className="text-3xl font-bold text-deepBlue mb-2">Analysis Complete</h2>
                                <div className="text-xl font-bold text-yellow-500 mb-2 flex items-center justify-center animate-bounce">
                                    <span>+50 Points Earned! 🏆</span>
                                </div>
                                <p className="text-gray-500 mb-8">Report verified and priority assigned.</p>

                                {/* Auto-Escalation Notification */}
                                {result.autoEscalated && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg text-left shadow-lg"
                                    >
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0">
                                                <AlertTriangle className="h-6 w-6 text-red-600 animate-pulse" />
                                            </div>
                                            <div className="ml-3">
                                                <h3 className="text-sm font-bold text-red-800">AUTOMATIC ESCALATION TRIGGERED</h3>
                                                <p className="text-sm text-red-700 mt-1">
                                                    Critical cluster detected. Our AI has automatically sent a <strong>WhatsApp Alert</strong> to the Municipal Pump Operator.
                                                </p>
                                                <p className="text-xs text-red-600 mt-2 font-mono bg-red-100 p-1 rounded inline-block">
                                                    Msg: "URGENT: Overflow at {location.lat.toFixed(4)},{location.lng.toFixed(4)}..."
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200 text-left">
                                    <h4 className="font-bold text-gray-700 mb-4 flex items-center">
                                        <AlertTriangle className="w-5 h-5 mr-2 text-aqua" /> AI Detection Results
                                    </h4>

                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-bold">Confidence Score</p>
                                            <div className="flex items-center mt-1">
                                                <div className="flex-1 h-2 bg-gray-200 rounded-full mr-3">
                                                    <div className={`h-2 rounded-full ${result.safetyScore > 70 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${result.safetyScore}%` }}></div>
                                                </div>
                                                <span className="font-bold text-lg">{result.safetyScore}%</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-bold">Priority Level</p>
                                            <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-bold ${result.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                                }`}>
                                                {result.priority || 'Normal'} Priority
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-bold mb-2">Visible Signs Detected</p>
                                        <div className="flex flex-wrap gap-2">
                                            {result.aiTags && result.aiTags.map((tag, index) => (
                                                <span key={index} className="bg-white border border-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium shadow-sm">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    onClick={() => navigate('/dashboard')}
                                    className="bg-aqua text-deepBlue font-bold py-3 px-8 rounded-full shadow-lg"
                                >
                                    Track on Live Map
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ReportPage;
