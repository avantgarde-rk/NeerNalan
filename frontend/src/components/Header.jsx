import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { Droplet, LogOut, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div onClick={() => navigate('/')} className="flex items-center cursor-pointer group">
                    <div className="bg-gradient-to-tr from-deepBlue to-aqua p-2 rounded-lg mr-3 shadow-md group-hover:scale-110 transition-transform">
                        <Droplet className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-deepBlue tracking-tight">NeerNalan</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    <button onClick={() => navigate('/')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wide">Home</button>
                    {user ? (
                        <>
                            <button onClick={() => navigate('/dashboard')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wide">Live Map</button>
                            <button onClick={() => navigate('/report')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wide">Report</button>
                            <button onClick={() => navigate('/calculator')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wide">Calculator</button>
                            <button onClick={() => navigate('/admin')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wider">Admin (Demo)</button>

                            <div className="flex items-center ml-4 border-l border-gray-200 pl-4">
                                <div className="mr-3 text-right">
                                    <p className="text-xs font-bold text-gray-900">{user.name}</p>
                                    <p className="text-[10px] text-gray-500 uppercase">{user.role}</p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-full transition"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <button onClick={() => navigate('/login')} className="text-gray-600 font-bold hover:text-aqua transition text-sm uppercase tracking-wide">Login</button>
                            <button onClick={() => navigate('/register')} className="bg-deepBlue hover:bg-blue-800 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 text-sm">
                                Join Now
                            </button>
                        </>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <ul className="flex flex-col p-4 space-y-4">
                            <li><button onClick={() => { navigate('/'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Home</button></li>
                            {user ? (
                                <>
                                    <li><button onClick={() => { navigate('/dashboard'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Live Map</button></li>
                                    <li><button onClick={() => { navigate('/report'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Report</button></li>
                                    <li><button onClick={() => { navigate('/calculator'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Calculator</button></li>
                                    {user.role === 'admin' && (
                                        <li><button onClick={() => { navigate('/admin'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Admin</button></li>
                                    )}
                                    <li className="pt-4 border-t border-gray-100">
                                        <button onClick={handleLogout} className="flex items-center text-red-500 font-bold">
                                            <LogOut className="w-5 h-5 mr-2" /> Logout ({user.name})
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li><button onClick={() => { navigate('/login'); setIsOpen(false); }} className="block w-full text-left font-bold text-gray-700">Login</button></li>
                                    <li><button onClick={() => { navigate('/register'); setIsOpen(false); }} className="block w-full text-left font-bold text-aqua">Sign Up</button></li>
                                </>
                            )}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
