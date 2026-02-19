import { useNavigate } from 'react-router-dom';
import { Droplet, Map, AlertTriangle, ArrowRight, ShieldCheck, Database, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-deepBlue via-blue-900 to-indigo-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519817914152-22d216bb9170?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20 filter blur-sm"></div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 px-4"
                >
                    <div className="flex items-center justify-center mb-6">
                        <Droplet className="w-16 h-16 text-aqua animate-pulse mr-4" />
                        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">NeerNalan</h1>
                    </div>
                    <p className="text-xl md:text-3xl mb-12 max-w-3xl mx-auto font-light leading-relaxed">
                        <span className="text-aqua font-semibold">AI-Powered</span> Community Water & Sanitation Monitoring for Tamil Nadu.
                    </p>

                    <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/report')}
                            className="bg-aqua hover:bg-blue-400 text-deepBlue text-lg font-bold py-4 px-10 rounded-full shadow-lg transition flex items-center justify-center group"
                        >
                            Report Issue <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/dashboard')}
                            className="bg-transparent border-2 border-aqua text-aqua hover:bg-aqua hover:text-deepBlue text-lg font-bold py-4 px-10 rounded-full transition shadow-lg backdrop-blur-sm"
                        >
                            View Live Map
                        </motion.button>
                    </div>
                </motion.div>

                {/* Simulated Floating Particles */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-400 rounded-full opacity-50 animate-bounce delay-700"></div>
                <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-aqua rounded-full opacity-30 animate-pulse delay-1000"></div>
            </section>

            {/* Stats Band */}
            <div className="bg-white py-10 shadow-md relative -mt-16 mx-4 md:mx-auto max-w-6xl rounded-2xl z-20 grid grid-cols-1 md:grid-cols-4 gap-8 text-center borderBorder-gray-100">
                <div>
                    <h3 className="text-4xl font-bold text-deepBlue">2,500+</h3>
                    <p className="text-gray-500 uppercase text-xs tracking-wider mt-2">Reports Resolved</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-green-600">98%</h3>
                    <p className="text-gray-500 uppercase text-xs tracking-wider mt-2">Verification Accuracy</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-blue-500">120</h3>
                    <p className="text-gray-500 uppercase text-xs tracking-wider mt-2">Active Clusters</p>
                </div>
                <div>
                    <h3 className="text-4xl font-bold text-orange-500">45m</h3>
                    <p className="text-gray-500 uppercase text-xs tracking-wider mt-2">Avg Response Time</p>
                </div>
            </div>

            {/* Features Grid */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-deepBlue to-aqua mb-6">Why NeerNalan?</h2>
                        <div className="w-24 h-1 bg-aqua mx-auto rounded-full mb-6"></div>
                        <p className="text-xl italic text-gray-500 max-w-2xl mx-auto">"Water is the driving force of all nature."</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <motion.div
                            whileHover={{ y: -10, rotate: 1 }}
                            className="relative group bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-red-600"></div>
                            <div className="p-10">
                                <div className="mb-6 opacity-80 group-hover:opacity-100 transition duration-300">
                                    <AlertTriangle className="w-14 h-14 text-red-500" />
                                </div>
                                <h3 className="text-3xl font-bold mb-3 text-gray-800 group-hover:text-red-600 transition">Instant Verify</h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    "See it. Snap it. Solve it."
                                </p>
                                <div className="text-sm text-gray-400 font-medium border-t pt-4 border-gray-100">
                                    AI-powered safety analysis in seconds.
                                </div>
                            </div>
                        </motion.div>

                        {/* Feature 2 */}
                        <motion.div
                            whileHover={{ y: -10, rotate: -1 }}
                            className="relative group bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600"></div>
                            <div className="p-10">
                                <div className="mb-6 opacity-80 group-hover:opacity-100 transition duration-300">
                                    <Map className="w-14 h-14 text-green-600" />
                                </div>
                                <h3 className="text-3xl font-bold mb-3 text-gray-800 group-hover:text-green-600 transition">Smart Clusters</h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    "Strength in numbers."
                                </p>
                                <div className="text-sm text-gray-400 font-medium border-t pt-4 border-gray-100">
                                    Auto-groups reports within 50m to flag high-risk zones.
                                </div>
                            </div>
                        </motion.div>

                        {/* Feature 3 */}
                        <motion.div
                            whileHover={{ y: -10, rotate: 1 }}
                            className="relative group bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                            <div className="p-10">
                                <div className="mb-6 opacity-80 group-hover:opacity-100 transition duration-300">
                                    <Award className="w-14 h-14 text-blue-500" />
                                </div>
                                <h3 className="text-3xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition">Impact & Earn</h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    "Be the change you want to see."
                                </p>
                                <div className="text-sm text-gray-400 font-medium border-t pt-4 border-gray-100">
                                    Track your impact and earn karma points for every valid report.
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
