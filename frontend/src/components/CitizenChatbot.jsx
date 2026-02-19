import { useState, useRef, useEffect, useContext } from 'react';
import { MessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const CitizenChatbot = () => {
    const { user } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "👋 Hi! I'm Neer Nalan Assistant. I can help you report issues, check status, or answer queries about water supply.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const [conversationStage, setConversationStage] = useState('idle'); // idle, complaint_description

    // Do not show on Admin page OR if user is an admin
    // We return null at the END to avoid "Rendered fewer hooks" error
    const shouldHide = location.pathname === '/admin' || (user && user.role === 'admin');

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    if (shouldHide) return null;

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate processing delay
        setTimeout(() => {
            let botResponse;

            if (conversationStage === 'complaint_description') {
                // Log the complaint
                const complaintId = `CMP-${Date.now().toString().slice(-4)}`;
                const newComplaint = {
                    id: complaintId,
                    text: userMessage.text,
                    timestamp: new Date().toISOString(),
                    status: 'Open'
                };

                const complaints = JSON.parse(localStorage.getItem('neernalan_citizen_complaints') || '[]');
                complaints.push(newComplaint);
                localStorage.setItem('neernalan_citizen_complaints', JSON.stringify(complaints));

                botResponse = {
                    text: `✅ Complaint logged successfully!\nTicket ID: ${complaintId}\nWe have notified the relevant department. You can track this ID later.`
                };
                setConversationStage('idle');
            } else {
                botResponse = generateResponse(userMessage.text.toLowerCase());
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse.text, sender: 'bot', action: botResponse.action }]);
            setIsTyping(false);

            if (botResponse.action) {
                botResponse.action();
            }
        }, 1000);
    };

    const generateResponse = (text) => {
        // Simple Rule-based Logic
        if (text.includes('complaint') || text.includes('complain') || text.includes('grievance')) {
            setConversationStage('complaint_description');
            return { text: "I'm sorry to hear that. Please describe your complaint in detail so I can log it for you." };
        }
        if (text.includes('report') || text.includes('issue') || text.includes('leak') || text.includes('overflow')) {
            return {
                text: "I can help you report that! 📸 Please simulate the report submission process below.",
                action: () => navigate('/report')
            };
        }

        if (text.includes('status') || text.includes('track')) {
            return { text: "To check the status of a report, please refer to your dashboard or provide the Report ID here (e.g., rep-001)." };
        }

        if (text.includes('rep-')) {
            // Simulated Status Check
            const reports = JSON.parse(localStorage.getItem('neernalan_reports') || '[]');
            const report = reports.find(r => text.includes(r.id.toLowerCase()) || r.id.toLowerCase() === text);
            if (report) {
                return { text: `📋 Report #${report.id} found.\nStatus: ${report.status}\nPriority: ${report.priority || 'Normal'}` };
            }
            return { text: "🚫 I couldn't find a report with that ID. Please check and try again." };
        }

        if (text.includes('cmp-')) {
            // Complaint Check
            const complaints = JSON.parse(localStorage.getItem('neernalan_citizen_complaints') || '[]');
            const complaint = complaints.find(c => text.includes(c.id.toLowerCase()) || c.id.toLowerCase() === text);
            if (complaint) {
                return { text: `📝 Complaint #${complaint.id} found.\nStatus: ${complaint.status}\nLogged: ${new Date(complaint.timestamp).toLocaleDateString()}` };
            }
            return { text: "🚫 I couldn't find a complaint with that Ticket ID." };
        }

        if (text.includes('timing') || text.includes('schedule') || text.includes('when')) {
            return { text: "🚰 Water supply for your area (Chennai - T. Nagar) is scheduled daily from 6:00 AM to 9:00 AM." };
        }

        if (text.includes('contact') || text.includes('call') || text.includes('help')) {
            return { text: "📞 Emergency Helpline: 1916\n📧 Email: help@neernalan.gov.in" };
        }

        if (text.includes('thank')) {
            return { text: "You're welcome! Let me know if you need anything else. 💧" };
        }

        return { text: "I'm not sure specifically, but I can help you report water issues, check timings, or track complaints. Try asking 'Report a leak' or 'Water timings'." };
    };

    return (
        <div className="fixed bottom-6 right-6 z-[60] font-sans">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white w-80 sm:w-96 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden mb-4 flex flex-col"
                        style={{ maxHeight: '500px' }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 flex justify-between items-center text-white">
                            <div className="flex items-center">
                                <div className="bg-white p-1.5 rounded-full mr-3">
                                    <Bot className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">Citizen Support</h3>
                                    <span className="text-xs text-blue-100 flex items-center">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></span> Online
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white hover:bg-blue-700 p-1 rounded-full transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 h-80">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${msg.sender === 'user'
                                            ? 'bg-blue-600 text-white rounded-tr-none'
                                            : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.text.split('\n').map((line, i) => (
                                            <p key={i} className={i > 0 ? 'mt-1' : ''}>{line}</p>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-200 p-3 rounded-2xl rounded-tl-none flex items-center space-x-1">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 bg-white border-t border-gray-100 flex items-center">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Type your query..."
                                className="flex-1 p-2 bg-gray-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 px-4"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="ml-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition group relative"
                >
                    <MessageSquare className="w-6 h-6" />
                    <span className="absolute right-0 top-0 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                    </span>
                </motion.button>
            )}
        </div>
    );
};

export default CitizenChatbot;
