import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ReportPage from './pages/ReportPage';
import AdminPage from './pages/AdminPage';
import CalculatorPage from './pages/CalculatorPage';
import CitizenChatbot from './components/CitizenChatbot';
import { AuthProvider } from './context/AuthContext';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="flex flex-col min-h-screen">
                    <Header />
                    <main className="flex-grow container mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/report" element={<ReportPage />} />
                            <Route path="/admin" element={<AdminPage />} />
                            <Route path="/calculator" element={<CalculatorPage />} />
                        </Routes>
                    </main>
                    <CitizenChatbot />
                    <Footer />
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
