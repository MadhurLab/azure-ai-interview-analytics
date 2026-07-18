import React, { useState } from 'react';

export default function App() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [responseInput, setResponseInput] = useState('');
  const [pitch, setPitch] = useState(140); // Default vocal pitch baseline (Hz)
  const [wpm, setWpm] = useState(135);     // Default words per minute baseline
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const sampleQuestions = [
    "Tell me about a high-pressure scenario where you had to debug a production environment fault.",
    "How do you resolve systemic architectural disagreements between engineering peers?",
    "Why should this organization onboard you to direct our core AI infrastructure pipeline?"
  ];

  const handleTelemetryEvaluation = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/evaluate-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: sampleQuestions[questionIndex],
          user_response: responseInput,
          simulated_speech_pitch: parseFloat(pitch),
          simulated_speaking_rate: parseInt(wpm)
        })
      });
      const resData = await response.json();
      setAnalysisResult(resData.data.analytics_output);
    } catch (error) {
      console.error("Transmission breakdown on cognitive interface node:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060814] text-slate-100 flex items-center justify-center p-6 relative overflow-hidden font-sans w-screen">
      
      {/* Matte Blur Ambient Background Emitters */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />

      {/* Glossy Glassmorphic Main Deck */}
      <div className="w-full max-w-5xl bg-slate-900/20 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-2xl shadow-cyan-950/10 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        
        {/* Top Highlight Gloss Rim */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        {/* Column Left: Input Deck */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <header className="border-b border-slate-800/80 pb-4">
            <span className="text-[10px] tracking-[0.25em] font-mono text-cyan-400 font-bold uppercase">Quantum Analytics Engine</span>
            <h1 className="text-3xl font-black text-slate-100 mt-1 tracking-tight">AI Interview Simulator</h1>
          </header>

          <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono text-slate-500 font-semibold">TARGET PROMPT // 0{questionIndex + 1}</span>
              <button 
                onClick={() => { setQuestionIndex((prev) => (prev + 1) % sampleQuestions.length); setAnalysisResult(null); }}
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition"
              >
                [ NEXT QUESTION ➔ ]
              </button>
            </div>
            <p className="text-base text-slate-200 font-medium leading-relaxed">{sampleQuestions[questionIndex]}</p>
          </div>

          <form onSubmit={handleTelemetryEvaluation} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Verbal Response Feed</label>
              <textarea
                className="w-full h-32 bg-slate-950/70 border border-slate-800 focus:border-cyan-500 rounded-xl p-4 text-slate-200 outline-none transition text-sm resize-none"
                placeholder="Type your simulated response payload or paste interview transcript lines..."
                value={responseInput}
                onChange={(e) => setResponseInput(e.target.value)}
                required
              />
            </div>

            {/* Simulated Audio Signal Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/30 border border-slate-900 rounded-xl p-4">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>Vocal Pitch Frequency</span>
                  <span className="text-cyan-400 font-bold">{pitch} Hz</span>
                </div>
                <input 
                  type="range" min="80" max="300" 
                  className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  value={pitch} onChange={(e) => setPitch(e.target.value)}
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>Speaking Speed metrics</span>
                  <span className="text-emerald-400 font-bold">{wpm} WPM</span>
                </div>
                <input 
                  type="range" min="60" max="240" 
                  className="w-full accent-emerald-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  value={wpm} onChange={(e) => setWpm(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white font-semibold py-3.5 rounded-xl shadow-xl shadow-cyan-950/20 transition duration-300 transform active:scale-[0.99] font-mono text-sm tracking-wider"
            >
              {isProcessing ? "PROCESSING COGNITIVE STREAM..." : "ENGAGE AI DIAGNOSTIC SCAN"}
            </button>
          </form>
        </div>

        {/* Column Right: Glossy Analytical Output HUD */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-b from-white/5 to-transparent backdrop-blur-xl border border-white/5 rounded-xl p-6 relative overflow-hidden min-h-[400px]">
          <div className="absolute inset-0 bg-cyan-500/[0.02] pointer-events-none" />
          
          {analysisResult ? (
            <div className="space-y-6 z-10 text-left my-auto">
              <div className="text-center border-b border-white/5 pb-4">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Telemetry Diagnostic Matrix</span>
                <div className="text-xs font-mono mt-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full inline-block text-cyan-300">
                  SECURE AWS PERSISTENCE ACTIVE
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Sentiment Vector</span>
                  <div className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">
                    {analysisResult.sentiment_polarity > 0 ? "🟢 Positive / Adaptive" : analysisResult.sentiment_polarity < 0 ? "🔴 Negative / Critical" : "⚪ Balanced / Neutral"}
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Dominant Emotional Tone</span>
                  <div className="text-lg font-bold text-cyan-300 mt-0.5">{analysisResult.primary_emotion}</div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Autonomic Nervous Strain</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{analysisResult.stress_level}</div>
                </div>
              </div>

              {/* Progress gauge element */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Structural Coherence Core</span>
                  <span className="font-bold text-slate-200">{analysisResult.coherence_score}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full transition-all duration-700"
                    style={{ width: `${analysisResult.coherence_score}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="m-auto text-center z-10 max-w-xs">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 text-xl shadow-inner shadow-white/10">
                🎙️
              </div>
              <h3 className="text-slate-200 font-bold mb-1 text-sm tracking-wide">Awaiting Signal Feed</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Initiate input parameters and execute the scanner framework to build the cloud transaction record.</p>
            </div>
          )}

          <div className="text-[9px] text-center text-slate-600 font-mono tracking-widest mt-4 border-t border-white/5 pt-3 z-10 uppercase">
            Aegis Core Security Node // Cloud Pipeline Bound
          </div>
        </div>

      </div>
    </div>
  );
}