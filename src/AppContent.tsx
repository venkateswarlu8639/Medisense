import React, { useState, useEffect, useRef } from 'react';
import { useApp } from './AppContext';
import { 
  Home, 
  Stethoscope, 
  Hospital, 
  AlertCircle, 
  User, 
  Mic, 
  MessageSquare, 
  Bell, 
  Video, 
  LayoutDashboard, 
  QrCode,
  Phone,
  Navigation,
  CheckCircle2,
  Clock,
  Plus,
  ArrowRight,
  Languages,
  LogOut,
  Search,
  MapPin,
  Calendar,
  Activity,
  Droplets,
  Footprints,
  Calculator,
  Smile,
  Volume2,
  X,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeSymptoms, chatWithAI } from './geminiService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { QRCodeSVG } from 'qrcode.react';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const { t } = useApp();
  const tabs = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'symptoms', icon: Stethoscope, label: t.symptomChecker },
    { id: 'hospitals', icon: Hospital, label: t.hospitals },
    { id: 'emergency', icon: AlertCircle, label: t.emergency },
    { id: 'profile', icon: User, label: t.profile },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 flex justify-around p-2 pb-6 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center p-2 transition-all duration-300 ${activeTab === tab.id ? 'text-blue-600 scale-110' : 'text-gray-400'}`}
        >
          <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-bold">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title }: { title: string }) => {
  const { t, logout } = useApp();
  return (
    <header className="bg-white text-blue-600 p-4 flex justify-between items-center sticky top-0 z-40 border-b border-blue-50">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-xl">
          <Activity className="text-white" size={20} />
        </div>
        <h1 className="font-extrabold text-xl tracking-tight text-blue-800">{title}</h1>
      </div>
      <div className="flex gap-2">
        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
};

// --- Auth Views ---

const LoginView = () => {
  const { t, login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email || 'user@example.com', email.split('@')[0] || 'User');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="inline-block bg-blue-600 p-4 rounded-3xl mb-4 shadow-lg shadow-blue-200">
            <Activity className="text-white" size={48} />
          </div>
          <h1 className="text-3xl font-black text-blue-900">{t.appName}</h1>
          <p className="text-gray-500 font-medium">{isSignup ? t.getStarted : t.welcomeBack}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">{t.email}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">{t.password}</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-200 active:scale-95 transition-all"
          >
            {isSignup ? t.signup : t.login}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400 font-bold">Or continue with</span></div>
        </div>

        <button 
          onClick={() => login('google@user.com', 'Google User')}
          className="w-full bg-white border-2 border-gray-50 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all"
        >
          <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
          {t.googleLogin}
        </button>

        <p className="text-center text-sm text-gray-500 font-medium">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <button 
            onClick={() => setIsSignup(!isSignup)}
            className="text-blue-600 font-bold ml-1"
          >
            {isSignup ? t.login : t.signup}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

const LoadingTipsView = ({ onComplete }: { onComplete: () => void }) => {
  const { t } = useApp();
  const [tipIndex, setTipIndex] = useState(0);
  const tips = t.healthTips;

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % tips.length);
    }, 2500);
    const timeout = setTimeout(onComplete, 8000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center p-8 text-white text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="mb-12"
      >
        <Activity size={64} />
      </motion.div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={tipIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-blue-200 uppercase tracking-widest">Health Tip</h2>
          <p className="text-2xl font-medium leading-relaxed italic">"{tips[tipIndex]}"</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-12 w-48 h-1.5 bg-blue-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 8, ease: "linear" }}
          className="h-full bg-white"
        />
      </div>
    </div>
  );
};

// --- Main Views ---

const HomeView = ({ setActiveTab }: { setActiveTab: (t: string) => void }) => {
  const { t, user } = useApp();
  const [tipIndex, setTipIndex] = useState(0);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const tips = t.healthTips;

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % tips.length);
    }, 5000);
    fetch('/api/hospitals').then(res => res.json()).then(data => setHospitals(data.slice(0, 3)));
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">{t.greeting.replace('User', user?.name || 'User')}</h2>
          <p className="text-gray-500 font-medium">How are you feeling today?</p>
        </div>
        <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
          <User size={24} />
        </div>
      </div>

      <section className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <h3 className="text-blue-200 font-bold text-xs uppercase tracking-widest">Daily Insight</h3>
          <AnimatePresence mode="wait">
            <motion.p 
              key={tipIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-lg font-bold leading-tight"
            >
              "{tips[tipIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>
        <Activity className="absolute -right-4 -bottom-4 text-white/10" size={120} />
      </section>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setActiveTab('chat')}
          className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-all"
        >
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
            <Smile size={32} />
          </div>
          <span className="font-black text-blue-900 text-sm">{t.aiAssistant}</span>
        </button>
        <button 
          onClick={() => setActiveTab('emergency')}
          className="bg-white p-6 rounded-[2rem] border border-red-50 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-all"
        >
          <div className="bg-red-50 p-4 rounded-2xl text-red-600">
            <AlertCircle size={32} />
          </div>
          <span className="font-black text-red-900 text-sm">{t.emergencySOS}</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-black text-gray-900 text-lg">{t.quickHospital}</h3>
          <button onClick={() => setActiveTab('hospitals')} className="text-blue-600 font-bold text-sm">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {hospitals.map(h => (
            <div 
              key={h.id} 
              onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`, '_blank')}
              className="min-w-[200px] bg-white p-4 rounded-2xl border border-blue-50 shadow-sm space-y-2 active:scale-95 transition-all cursor-pointer"
            >
              <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600">
                <Hospital size={20} />
              </div>
              <h4 className="font-bold text-gray-800 text-sm">{h.name}</h4>
              <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={12} /> {h.distance} away</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center gap-2">
          <Droplets className="text-blue-600" size={24} />
          <span className="text-[10px] font-bold text-blue-800 uppercase">{t.waterReminder}</span>
          <span className="font-black text-blue-900">1.2L</span>
        </div>
        <div className="bg-green-50 p-4 rounded-2xl flex flex-col items-center gap-2">
          <Footprints className="text-green-600" size={24} />
          <span className="text-[10px] font-bold text-green-800 uppercase">{t.steps}</span>
          <span className="font-black text-green-900">4,520</span>
        </div>
        <div className="bg-purple-50 p-4 rounded-2xl flex flex-col items-center gap-2">
          <Calculator className="text-purple-600" size={24} />
          <span className="text-[10px] font-bold text-purple-800 uppercase">{t.bmi}</span>
          <span className="font-black text-purple-900">22.4</span>
        </div>
      </div>
    </div>
  );
};

const SymptomChecker = () => {
  const { t, language } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isListening, setIsListening] = useState(false);

  const handleAnalyze = async () => {
    if (!input) return;
    setLoading(true);
    const res = await analyzeSymptoms(input, language);
    setResult(res);
    setLoading(false);
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      setInput(event.results[0][0].transcript);
    };
    recognition.start();
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <h2 className="text-2xl font-black text-gray-900">{t.symptomChecker}</h2>
      
      <div className="space-y-4">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.symptomsInput}
            className="w-full h-40 p-5 bg-white border-2 border-blue-50 rounded-[2rem] shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-200 outline-none resize-none font-medium transition-all"
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={startListening}
              className={`p-4 rounded-2xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
            >
              <Mic size={20} />
            </button>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !input}
          className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-100 disabled:opacity-50 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {loading ? <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" /> : t.checkSymptoms}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-[2rem] border-2 shadow-lg ${
              result.severity === 'red' ? 'bg-red-50 border-red-100' :
              result.severity === 'yellow' ? 'bg-yellow-50 border-yellow-100' :
              'bg-green-50 border-green-100'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
                result.severity === 'red' ? 'bg-red-500' :
                result.severity === 'yellow' ? 'bg-yellow-500' :
                'bg-green-500'
              }`}>
                <AlertCircle size={24} />
              </div>
              <h3 className={`font-black text-xl ${
                result.severity === 'red' ? 'text-red-900' :
                result.severity === 'yellow' ? 'text-yellow-900' :
                'text-green-900'
              }`}>
                {result.severity === 'red' ? t.emergencyCare :
                 result.severity === 'yellow' ? t.doctorVisit :
                 t.homeCare}
              </h3>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/50 p-4 rounded-2xl">
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{t.suggestions}</p>
                <p className="text-gray-800 font-medium leading-relaxed">{result.advice}</p>
              </div>
              <div className="bg-white/50 p-4 rounded-2xl">
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{t.precautions}</p>
                <p className="text-gray-800 font-medium leading-relaxed">{result.nextSteps}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HospitalsView = () => {
  const { t } = useApp();
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hospitals')
      .then(res => res.json())
      .then(data => {
        setHospitals(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <h2 className="text-2xl font-black text-gray-900">{t.nearbyHospitals}</h2>
      
      <div className="h-48 bg-blue-50 rounded-[2rem] overflow-hidden relative border-2 border-blue-100 shadow-inner">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-blue-400 gap-2">
          <MapPin size={48} className="animate-bounce" />
          <p className="font-black text-sm uppercase tracking-widest">Interactive Map</p>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />)
        ) : (
          hospitals.map(h => (
            <motion.div 
              key={h.id} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-5 rounded-[2rem] border border-blue-50 shadow-sm space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-black text-gray-900">{h.name}</h3>
                  <p className="text-xs text-gray-500 font-medium flex items-center gap-1"><MapPin size={12} /> {h.address}</p>
                  <p className="text-xs text-blue-600 font-bold">{h.distance} {t.distance}</p>
                </div>
                <div className="bg-green-50 text-green-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase">
                  {h.waitTime} {t.waitingTime}
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`, '_blank')}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <Navigation size={14} /> {t.directions}
                </button>
                <button 
                  onClick={() => window.open(`tel:${h.contact}`, '_self')}
                  className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <Phone size={14} /> Call
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const EmergencyView = () => {
  const { t, emergencyContacts } = useApp();
  const [sosActive, setSosActive] = useState(false);
  const [timer, setTimer] = useState(3);
  const [sosStatus, setSosStatus] = useState<'idle' | 'counting' | 'triggered'>('idle');
  const intervalRef = useRef<any>(null);

  const triggerSOS = () => {
    setSosStatus('triggered');
    
    // 1. Trigger phone call to 108
    window.open('tel:108', '_self');

    // 2. Get location and notify contacts
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const message = `${t.sosSms}${mapsLink}`;
        
        // Simulate sending SMS to each contact
        emergencyContacts.forEach(contact => {
          console.log(`Sending SMS to ${contact.name} (${contact.phone}): ${message}`);
          // In a real app, you might use a service or window.open(`sms:${contact.phone}?body=${encodeURIComponent(message)}`)
        });
      }, (error) => {
        console.error("Error getting location:", error);
      });
    }
  };

  const startSOS = () => {
    setSosActive(true);
    setSosStatus('counting');
    setTimer(3);
    intervalRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          triggerSOS();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    clearInterval(intervalRef.current);
    if (sosStatus !== 'triggered') {
      setSosActive(false);
      setSosStatus('idle');
      setTimer(3);
    }
  };

  return (
    <div className="p-4 space-y-8 pb-24 flex flex-col items-center">
      <h2 className="text-2xl font-black text-gray-900 w-full">{t.emergency}</h2>

      <div className="relative py-10">
        <AnimatePresence>
          {sosActive && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0.2 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute inset-0 bg-red-500 rounded-full"
            />
          )}
        </AnimatePresence>
        
        <button
          onMouseDown={startSOS}
          onMouseUp={cancelSOS}
          onMouseLeave={cancelSOS}
          onTouchStart={startSOS}
          onTouchEnd={cancelSOS}
          className={`w-56 h-56 rounded-full shadow-2xl flex flex-col items-center justify-center gap-2 active:scale-90 transition-all z-10 relative border-[12px] ${sosActive ? 'bg-red-700 border-red-900' : 'bg-red-600 border-red-700'}`}
        >
          {sosActive ? (
            <span className="text-6xl font-black text-white">{timer}</span>
          ) : (
            <>
              <AlertCircle size={72} className="text-white" />
              <span className="text-3xl font-black text-white tracking-tighter">SOS</span>
            </>
          )}
        </button>
      </div>

      <div className="text-center space-y-2">
        <p className="text-gray-900 font-black text-lg">HOLD FOR 3 SECONDS</p>
        <p className="text-gray-500 font-medium">To trigger emergency response</p>
      </div>

      <AnimatePresence>
        {sosStatus === 'triggered' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[100] bg-red-600/95 flex flex-col items-center justify-center p-8 text-white text-center space-y-8"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="bg-white text-red-600 p-8 rounded-full"
            >
              <AlertCircle size={64} />
            </motion.div>
            <div className="space-y-2">
              <h3 className="text-4xl font-black">{t.sosTriggered}</h3>
              <p className="text-xl font-bold opacity-90">{t.callingAmbulance}</p>
              <p className="text-lg opacity-80">{t.notifyingContacts}</p>
            </div>
            <button 
              onClick={() => setSosStatus('idle')}
              className="bg-white text-red-600 px-12 py-4 rounded-2xl font-black text-lg shadow-xl active:scale-95 transition-all"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full grid grid-cols-1 gap-4">
        <div className="bg-white p-5 rounded-[2rem] border-2 border-red-50 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-3 rounded-2xl text-red-600">
              <Phone size={24} />
            </div>
            <div>
              <p className="font-black text-gray-900">{t.callAmbulance}</p>
              <p className="text-xs text-gray-400 font-bold">DIAL 108</p>
            </div>
          </div>
          <button 
            onClick={() => window.open('tel:108', '_self')}
            className="bg-red-600 text-white p-3 rounded-xl shadow-lg shadow-red-100 active:scale-90 transition-all"
          >
            <Phone size={20} />
          </button>
        </div>

        <div className="bg-white p-5 rounded-[2rem] border-2 border-blue-50 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
              <Navigation size={24} />
            </div>
            <div>
              <p className="font-black text-gray-900">{t.liveLocation}</p>
              <p className="text-xs text-gray-400 font-bold">Sharing with {emergencyContacts.length} contacts</p>
            </div>
          </div>
          <div className="w-12 h-6 bg-blue-600 rounded-full relative">
            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileView = () => {
  const { t, profile, updateProfile, language, setLanguage, logout, user, emergencyContacts, addEmergencyContact, removeEmergencyContact } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) return;
    addEmergencyContact(newContact);
    setNewContact({ name: '', phone: '' });
    setShowAddContact(false);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-blue-50 flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-[2rem] flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <User size={48} />
          </div>
          <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-md border border-blue-50 text-blue-600">
            <Plus size={16} />
          </button>
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-900">{user?.name || 'John Doe'}</h2>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">{user?.email || 'john@example.com'}</p>
        </div>
        <div className="flex gap-2 w-full">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-2xl font-black text-sm active:scale-95 transition-all"
          >
            {isEditing ? t.saveProfile : t.editProfile}
          </button>
          <button 
            onClick={logout}
            className="p-3 bg-red-50 text-red-600 rounded-2xl active:scale-95 transition-all"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-blue-50 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-black text-gray-900 flex items-center gap-2"><QrCode size={20} className="text-blue-600" /> {t.qrHealthId}</h3>
          <button className="text-blue-600 font-bold text-sm">Download</button>
        </div>
        <div className="flex justify-center p-6 bg-blue-50/50 rounded-3xl border-2 border-dashed border-blue-100">
          <QRCodeSVG value={`https://medisense.app/id/${user?.email || 'guest'}`} size={160} fgColor="#1e40af" />
        </div>
        <p className="text-center text-xs text-gray-400 font-medium leading-relaxed">{t.scanQr}</p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center ml-2">
          <h3 className="font-black text-gray-900 text-lg">{t.emergencyContacts}</h3>
          <button 
            onClick={() => setShowAddContact(!showAddContact)}
            className="text-blue-600 bg-blue-50 p-2 rounded-xl active:scale-90 transition-all"
          >
            <Plus size={20} />
          </button>
        </div>

        <AnimatePresence>
          {showAddContact && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white p-5 rounded-[2rem] border border-blue-50 shadow-sm space-y-4 overflow-hidden"
            >
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder={t.contactName}
                  value={newContact.name}
                  onChange={e => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
                <input 
                  type="tel" 
                  placeholder={t.phoneNumber}
                  value={newContact.phone}
                  onChange={e => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
                <button 
                  onClick={handleAddContact}
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-100 active:scale-95 transition-all"
                >
                  {t.addContact}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {emergencyContacts.length === 0 ? (
            <p className="text-center text-gray-400 font-bold py-4">{t.noContacts}</p>
          ) : (
            emergencyContacts.map(contact => (
              <div key={contact.id} className="bg-white p-4 rounded-[2rem] border border-blue-50 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-black text-gray-900">{contact.name}</p>
                    <p className="text-xs text-gray-400 font-bold">{contact.phone}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeEmergencyContact(contact.id)}
                  className="text-red-400 p-2 hover:bg-red-50 rounded-xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-black text-gray-900 text-lg ml-2">{t.healthProfile}</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: t.age, key: 'age', icon: Activity },
            { label: t.gender, key: 'gender', icon: User },
            { label: t.bp, key: 'bp', icon: Activity },
            { label: t.diabetes, key: 'diabetes', icon: Activity },
            { label: t.allergies, key: 'allergies', icon: AlertCircle },
          ].map(field => (
            <div key={field.key} className="bg-white p-5 rounded-[2rem] border border-blue-50 shadow-sm space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest flex items-center gap-1">
                <field.icon size={10} /> {field.label}
              </p>
              {isEditing ? (
                <input 
                  type="text" 
                  value={(profile as any)[field.key]} 
                  onChange={e => updateProfile({ [field.key]: e.target.value })}
                  className="font-black text-gray-900 w-full outline-none bg-blue-50 rounded-lg px-2 py-1"
                />
              ) : (
                <p className="font-black text-gray-900">{(profile as any)[field.key]}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-black text-gray-900 text-lg ml-2">{t.language}</h3>
        <div className="grid grid-cols-3 gap-3">
          {(['en', 'te', 'hi'] as const).map(lang => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`py-4 rounded-2xl font-black text-sm transition-all ${
                language === lang ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white border border-blue-50 text-gray-400'
              }`}
            >
              {lang === 'en' ? 'English' : lang === 'te' ? 'తెలుగు' : 'हिन्दी'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const MedicineView = () => {
  const { t, medicines, addMedicine, toggleMedicine } = useApp();
  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = () => {
    if (!name || !time) return;
    addMedicine({ name, time });
    setName('');
    setTime('');
    setShowAdd(false);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900">{t.medicineReminder}</h2>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-100 active:scale-90 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>
      
      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-blue-50 space-y-4 overflow-hidden"
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-400 uppercase ml-1">Medicine Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                  placeholder="e.g. Paracetamol"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-400 uppercase ml-1">Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
              </div>
              <button
                onClick={handleAdd}
                className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all"
              >
                {t.saveProfile}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {medicines.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <div className="bg-blue-50 w-20 h-20 rounded-[2rem] flex items-center justify-center text-blue-300 mx-auto">
              <Clock size={40} />
            </div>
            <p className="text-gray-400 font-bold">No medicines added yet</p>
          </div>
        ) : (
          medicines.map(m => (
            <motion.div 
              key={m.id} 
              layout
              className={`p-5 rounded-[2rem] border flex items-center justify-between shadow-sm transition-all ${
                m.taken ? 'bg-gray-50 border-gray-100' : 'bg-white border-blue-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl ${m.taken ? 'bg-gray-200 text-gray-400' : 'bg-blue-100 text-blue-600'}`}>
                  <Activity size={24} />
                </div>
                <div>
                  <p className={`font-black text-lg ${m.taken ? 'line-through text-gray-400' : 'text-gray-900'}`}>{m.name}</p>
                  <p className="text-xs text-gray-400 font-bold flex items-center gap-1"><Clock size={12} /> {m.time}</p>
                </div>
              </div>
              <button
                onClick={() => toggleMedicine(m.id)}
                className={`w-12 h-12 rounded-2xl border-4 flex items-center justify-center transition-all ${
                  m.taken ? 'bg-green-500 border-green-200 text-white' : 'border-blue-50 bg-blue-50 text-blue-600'
                }`}
              >
                {m.taken ? <CheckCircle2 size={24} /> : <Plus size={24} />}
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const TelemedicineView = () => {
  const { t } = useApp();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <h2 className="text-2xl font-black text-gray-900">{t.telemedicine}</h2>
      
      <div className="space-y-4">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-40 bg-gray-100 rounded-2xl animate-pulse" />)
        ) : (
          doctors.map((doc, i) => (
            <motion.div 
              key={doc.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm space-y-6"
            >
              <div className="flex gap-5">
                <div className="w-20 h-20 bg-blue-100 rounded-[1.5rem] flex items-center justify-center text-blue-600 shadow-inner">
                  <User size={40} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-black text-gray-900 text-lg">{doc.name}</h3>
                  <p className="text-sm text-blue-600 font-bold uppercase tracking-wider">{doc.specialty}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-yellow-500 text-lg">★</span>
                    <span className="text-sm font-black text-gray-700">{doc.rating}</span>
                    <span className="text-xs text-gray-400 font-medium ml-1">({doc.experience})</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-2 bg-blue-600 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-blue-100">
                  <Video size={18} /> {t.videoConsultation}
                </button>
                <button className="flex-1 bg-blue-50 text-blue-600 py-4 rounded-2xl font-black text-sm active:scale-95 transition-all">
                  Book
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const ChatView = () => {
  const { t, language } = useApp();
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello! I am your MediSense Assistant. How can I help you stay healthy today? 😊" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    
    const aiResponse = await chatWithAI(userMsg, language, messages);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || "I'm sorry, I encountered an error. 😊" }]);
    setLoading(false);

    // TTS
    if (aiResponse) {
      const utterance = new SpeechSynthesisUtterance(aiResponse);
      utterance.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-blue-50/30">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
        {messages.map((m, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-5 rounded-[2rem] shadow-sm leading-relaxed font-medium ${
              m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-100' : 'bg-white text-gray-800 border border-blue-50 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-5 rounded-[2rem] border border-blue-50 rounded-tl-none flex gap-2 items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 bg-white border-t border-blue-50 flex gap-3 items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold pr-12"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400">
            <Mic size={20} />
          </button>
        </div>
        <button
          onClick={handleSend}
          disabled={loading}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-90 transition-all"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
};

const DashboardView = () => {
  const { t } = useApp();
  const [trends, setTrends] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/trends').then(res => res.json()).then(setTrends);
    fetch('/api/alerts').then(res => res.json()).then(setAlerts);
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <h2 className="text-2xl font-black text-gray-900">{t.communityHealth}</h2>

      <div className="space-y-4">
        <h3 className="font-black text-gray-900 text-lg ml-2">{t.healthAlerts}</h3>
        {alerts.map(a => (
          <div key={a.id} className={`p-5 rounded-[2rem] border-2 flex gap-4 items-start ${a.type === 'Warning' ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'}`}>
            <div className={`p-3 rounded-2xl ${a.type === 'Warning' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}`}>
              <AlertCircle size={20} />
            </div>
            <div>
              <p className={`font-black uppercase text-[10px] tracking-widest ${a.type === 'Warning' ? 'text-red-600' : 'text-blue-600'}`}>{a.type}</p>
              <p className="text-gray-800 font-bold text-sm">{a.message}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-blue-50 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-black text-gray-900">{t.diseaseTrends}</h3>
          <div className="flex gap-2">
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full" /><span className="text-[10px] font-bold text-gray-400">Flu</span></div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full" /><span className="text-[10px] font-bold text-gray-400">Dengue</span></div>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trends}>
              <defs>
                <linearGradient id="colorFlu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} />
              <YAxis hide />
              <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'}} />
              <Area type="monotone" dataKey="flu" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorFlu)" />
              <Area type="monotone" dataKey="dengue" stroke="#10b981" strokeWidth={4} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-blue-50 space-y-4">
        <h3 className="font-black text-gray-900">{t.smartQueue}</h3>
        <div className="space-y-4">
          {[
            { name: "City General", time: "15m", load: 40 },
            { name: "Apollo Health", time: "45m", load: 85 },
            { name: "Care Hospital", time: "30m", load: 60 },
          ].map((h, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">{h.name}</span>
                <span className="text-blue-600">{h.time}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${h.load}%` }}
                  className={`h-full ${h.load > 80 ? 'bg-red-500' : h.load > 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const { isAuthenticated, t } = useApp();
  const [activeTab, setActiveTab] = useState('home');
  const [showTips, setShowTips] = useState(false);
  const [hasSeenTips, setHasSeenTips] = useState(false);

  useEffect(() => {
    if (isAuthenticated && !hasSeenTips) {
      setShowTips(true);
    }
  }, [isAuthenticated]);

  const handleTipsComplete = () => {
    setShowTips(false);
    setHasSeenTips(true);
  };

  if (!isAuthenticated) return <LoginView />;
  if (showTips) return <LoadingTipsView onComplete={handleTipsComplete} />;

  return (
    <div className="min-h-screen bg-[#f8fbff] font-sans text-gray-900">
      <Header title={activeTab === 'home' ? t.appName : t[activeTab] || t.appName} />
      
      <main className="max-w-md mx-auto min-h-[calc(100vh-140px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}
            {activeTab === 'symptoms' && <SymptomChecker />}
            {activeTab === 'hospitals' && <HospitalsView />}
            {activeTab === 'emergency' && <EmergencyView />}
            {activeTab === 'profile' && <ProfileView />}
            {activeTab === 'medicine' && <MedicineView />}
            {activeTab === 'telemedicine' && <TelemedicineView />}
            {activeTab === 'chat' && <ChatView />}
            {activeTab === 'dashboard' && <DashboardView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Floating Action Button for AI Assistant */}
      {activeTab !== 'chat' && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setActiveTab('chat')}
          className="fixed bottom-24 right-6 bg-blue-600 text-white p-5 rounded-[2rem] shadow-2xl shadow-blue-200 z-50 active:scale-90 transition-all"
        >
          <Smile size={32} />
        </motion.button>
      )}
    </div>
  );
}
