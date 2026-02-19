import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { ShieldCheck, Info } from 'lucide-react';

const LoginPage = () => {
    const { login, user, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/report');
            }
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        const success = await login(email, password);
        if (!success) {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-deepBlue mb-6 text-center">Welcome Back</h2>

                {/* Admin Access Info for Judges */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-900 shadow-sm animate-pulse-slow">
                    <div className="flex items-center gap-2 font-bold mb-2">
                        <ShieldCheck className="w-5 h-5 text-blue-600" />
                        <span>Judge / Admin Access</span>
                    </div>
                    <div className="bg-white p-3 rounded border border-blue-100 font-mono text-xs">
                        <div className="flex justify-between mb-1">
                            <span className="text-gray-500">Email:</span>
                            <span className="font-bold select-all">admin@neernalan.com</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Password:</span>
                            <span className="font-bold select-all">admin123</span>
                        </div>
                    </div>
                </div>

                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-aqua"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-aqua"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-deepBlue text-white py-3 rounded-lg hover:bg-blue-800 transition transform hover:scale-[1.02]"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p className="mt-4 text-center">
                    Don't have an account? <Link to="/register" className="text-aqua font-bold hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
