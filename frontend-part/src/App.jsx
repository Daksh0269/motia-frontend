import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, Loader2, Youtube, Search, Bot, Mail } from 'lucide-react';

// --- Configuration ---
// Ensure this points to your LIVE Motia Backend
const API_URL = import.meta.env.VITE_API_URL || "https://v9vhsr-4b9v3w.aksh-oz9t7120cd.motia.cloud"; 

function App() {
  const [formData, setFormData] = useState({ channelName: '', email: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | completed | error
  const [jobID, setJobID] = useState(null);
  const [progressStep, setProgressStep] = useState(0);
  const [resultData, setResultData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Polling Logic: Checks status every 2 seconds
  useEffect(() => {
    let interval;
    if (status === 'loading' && jobID) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`${API_URL}/status?jobID=${jobID}`);
          const data = await res.json();

          if (data.status === 'resolving_channel') setProgressStep(1);
          if (data.status === 'videos_fetched') setProgressStep(2);
          if (data.status === 'generating_ai_titles') setProgressStep(3);
          
          if (data.status === 'completed') {
            setResultData(data);
            setStatus('completed');
            setProgressStep(4);
            clearInterval(interval);
          }
          
          if (data.status === 'failed') {
            setStatus('error');
            setErrorMessage(data.errorMessage || "Something went wrong processing your request.");
            clearInterval(interval);
          }
        } catch (err) {
          console.error("Polling error", err);
        }
      }, 2000); // Check every 2s
    }
    return () => clearInterval(interval);
  }, [status, jobID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setProgressStep(0);
    setErrorMessage('');
    
    try {
      const response = await fetch(`${API_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      // FIX: Check data.jobID first, and use ?. (optional chaining) for data.body
      const returnedJobID = data.jobID || data.body?.jobID;

      if (!response.ok) {
        throw new Error(data.message || data.body?.message || 'Failed to start');
      }
      
      if (!returnedJobID) {
        throw new Error("No Job ID received from backend");
      }
      
      setJobID(returnedJobID);
      
    } catch (error) {
      console.error("Submit Error:", error);
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-200 mb-6">
            <Sparkles className="w-3 h-3" />
            <span>Powered by Gemini 2.0 & Motia</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Viral Titles.<br /> In Seconds.
          </h1>
          <p className="text-lg text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Stop guessing. Let AI analyze your channel and generate high-CTR titles backed by data.
          </p>
        </motion.div>

        {/* Main Interface */}
        <div className="max-w-md mx-auto">
          <AnimatePresence mode='wait'>
            
            {/* STATE: IDLE (Form) */}
            {status === 'idle' && (
              <motion.form 
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                  <div className="relative bg-[#0A0A0A] border border-white/10 rounded-xl p-1 flex items-center shadow-2xl">
                    <div className="pl-4 text-neutral-500">
                      <Youtube className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="@ChannelHandle"
                      className="w-full bg-transparent border-none text-white placeholder-neutral-600 focus:ring-0 py-4 px-4 outline-none"
                      value={formData.channelName}
                      onChange={(e) => setFormData({...formData, channelName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="relative bg-[#0A0A0A] border border-white/10 rounded-xl p-1 flex items-center">
                   <div className="pl-4 text-neutral-500">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full bg-transparent border-none text-white placeholder-neutral-600 focus:ring-0 py-4 px-4 outline-none"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black font-semibold h-14 rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 group"
                >
                  Generate Titles
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <p className="text-xs text-center text-neutral-600 pt-2">
                   *Results sent to email & shown here.
                </p>
              </motion.form>
            )}

            {/* STATE: LOADING (Progress) */}
            {status === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 shadow-2xl"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="relative mb-8">
                     <div className="w-16 h-16 border-4 border-white/10 border-t-purple-500 rounded-full animate-spin"></div>
                     <div className="absolute inset-0 flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white/50" />
                     </div>
                  </div>
                  
                  <h3 className="text-xl font-medium text-white mb-6">Analyzing Channel</h3>
                  
                  <div className="w-full space-y-4">
                    <StepItem label="Connecting to YouTube API" active={progressStep >= 0} completed={progressStep > 0} icon={Search} />
                    <StepItem label="Fetching Recent Videos" active={progressStep >= 1} completed={progressStep > 1} icon={Youtube} />
                    <StepItem label="Generating AI Titles (Gemini)" active={progressStep >= 2} completed={progressStep > 2} icon={Sparkles} />
                    <StepItem label="Finalizing & Sending Email" active={progressStep >= 3} completed={progressStep > 3} icon={Mail} />
                  </div>
                </div>
              </motion.div>
            )}

             {/* STATE: ERROR */}
             {status === 'error' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-500/10 border border-red-500/20 text-red-200 p-6 rounded-xl text-center"
              >
                <p className="font-medium">Error</p>
                <p className="text-sm opacity-80 mt-1">{errorMessage}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-4 text-xs bg-red-500/20 px-4 py-2 rounded-lg hover:bg-red-500/30 transition"
                >
                  Try Again
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* STATE: COMPLETED (Results) */}
        {status === 'completed' && resultData && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-20"
          >
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold">Results for {resultData.channelName}</h2>
                <button 
                  onClick={() => { setStatus('idle'); setFormData({ channelName: '', email: '' }); }}
                  className="text-sm text-neutral-400 hover:text-white transition"
                >
                  Analyze Another
                </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {resultData.suggestions.map((video, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Original Video</span>
                      <h3 className="text-lg font-medium text-white/80 mt-1">{video.originalTitle}</h3>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mt-6">
                    {video.suggestions.map((sug, sIdx) => (
                      <div key={sIdx} className="group relative bg-white/5 p-4 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all">
                        <div className="flex gap-3">
                          <div className="mt-1 min-w-[20px] h-[20px] rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold">
                            {sIdx + 1}
                          </div>
                          <div>
                            <p className="text-white font-medium text-lg">{sug.title}</p>
                            <p className="text-sm text-neutral-500 mt-1">{sug.rationale}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}

// Helper Component for Progress Steps
function StepItem({ label, active, completed, icon: Icon }) {
  return (
    <div className={`flex items-center gap-3 transition-colors duration-300 ${active || completed ? 'text-white' : 'text-neutral-600'}`}>
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300
        ${completed ? 'bg-green-500 border-green-500 text-black' : 
          active ? 'bg-white/10 border-white text-white animate-pulse' : 
          'bg-transparent border-neutral-800 text-neutral-600'}
      `}>
        {completed ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export default App;