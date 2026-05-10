import React, { useState, useRef, useEffect } from 'react';
import { useMacroStore } from '../store/useMacroStore';
import { Terminal, AlertCircle, FileCode2, Download, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ConsolePanel: React.FC = () => {
  const { expandedCode, errors, steps, currentStepIndex } = useMacroStore();
  const [activeTab, setActiveTab] = useState<'output' | 'errors' | 'trace'>('output');
  const traceEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll trace if playing
  useEffect(() => {
    if (activeTab === 'trace' && traceEndRef.current) {
      traceEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [currentStepIndex, activeTab]);

  const handleExport = () => {
    let content = '';
    if (activeTab === 'output') content = expandedCode || 'No output.';
    if (activeTab === 'errors') content = errors.map(e => `[${e.type}] Line ${e.lineNumber}: ${e.message}`).join('\n') || 'No errors.';
    if (activeTab === 'trace') content = steps.map(s => `Pass ${s.pass} | L${s.lineNumber} | ${s.action} | ${s.lineContent}`).join('\n') || 'No trace.';
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minimacro_${activeTab}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0e]">
      {/* Header / Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2 border-b border-gray-800 bg-[#121218] shrink-0 gap-2 sm:gap-0">
        <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-800 overflow-x-auto">
          <button
            onClick={() => setActiveTab('output')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors shrink-0 ${
              activeTab === 'output' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Output</span>
          </button>
          <button
            onClick={() => setActiveTab('errors')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors shrink-0 ${
              activeTab === 'errors' ? 'bg-red-500/10 text-red-400 shadow-sm' : 'text-gray-500 hover:text-red-400/70'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Errors</span>
            {errors.length > 0 && (
              <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full ml-1 leading-none">
                {errors.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('trace')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors shrink-0 ${
              activeTab === 'trace' ? 'bg-blue-500/10 text-blue-400 shadow-sm' : 'text-gray-500 hover:text-blue-400/70'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Trace</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button 
            onClick={handleExport}
            className="p-1.5 bg-gray-800 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors border border-gray-700"
            title={`Export ${activeTab}`}
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-0 p-3 overflow-y-auto font-mono text-sm bg-[#050508] relative custom-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'output' && (
            <motion.div
              key="output"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              {expandedCode ? (
                <div className="text-gray-300 whitespace-pre-wrap pl-2 border-l-2 border-green-500/30">
                  {expandedCode}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-600 italic space-y-2">
                  <Terminal className="w-8 h-8 opacity-20" />
                  <span>No output yet. Run the processor.</span>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'errors' && (
            <motion.div
              key="errors"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {errors.length === 0 ? (
                <div className="flex items-center text-green-500/80 p-3 bg-green-500/5 border border-green-500/10 rounded-lg">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  <span className="text-sm">Zero errors found. Ready to assemble!</span>
                </div>
              ) : (
                errors.map((err, i) => (
                  <div key={i} className="bg-red-500/5 border border-red-500/20 rounded-lg p-3 relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500" />
                    <div className="flex items-center justify-between mb-1 pl-2">
                      <div className="flex items-center space-x-2 text-red-400 font-bold text-xs uppercase tracking-wide">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{err.type}</span>
                      </div>
                      {err.lineNumber > 0 && <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded font-mono">Line {err.lineNumber}</span>}
                    </div>
                    <p className="text-gray-300 text-sm mb-2 pl-2">{err.message}</p>
                    <div className="pl-2 flex items-start space-x-1.5 text-xs text-gray-500">
                      <span className="text-blue-400 font-bold">Fix:</span>
                      <span>{err.suggestedFix}</span>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'trace' && (
            <motion.div
              key="trace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1 pb-8" // pb-8 for auto-scroll padding
            >
              {steps.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-600 italic space-y-2">
                  <FileCode2 className="w-8 h-8 opacity-20" />
                  <span>Execution trace will appear here.</span>
                </div>
              ) : (
                steps.map((step, i) => {
                  const isActive = i === currentStepIndex;
                  const isPass1 = step.pass === 1;
                  return (
                    <div 
                      key={i} 
                      className={`px-2 py-1.5 rounded-lg border transition-all duration-300 ${
                        isActive 
                          ? 'bg-blue-500/10 border-blue-500/30 scale-[1.01] shadow-lg shadow-blue-500/5' 
                          : 'border-transparent hover:bg-gray-800/30'
                      }`}
                    >
                      <div className="flex items-start">
                        <div className="w-6 shrink-0 mt-0.5">
                          {isActive ? <ChevronRight className="w-4 h-4 text-blue-400 animate-pulse" /> : <div className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-0.5">
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isPass1 ? 'bg-purple-500/20 text-purple-300' : 'bg-cyan-500/20 text-cyan-300'}`}>
                              P{step.pass}
                            </span>
                            {step.lineNumber > 0 && <span className="text-[10px] text-gray-500">L{step.lineNumber}</span>}
                            <span className={`text-xs font-semibold ${isActive ? 'text-gray-200' : 'text-gray-400'}`}>
                              {step.action}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 font-sans ml-1">
                            {step.description}
                          </div>
                          {isActive && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              className="mt-2 p-2 bg-black/40 rounded border border-gray-800 text-green-400 font-mono text-xs overflow-x-auto"
                            >
                              {'>'} {step.lineContent}
                            </motion.div>
                          )}
                        </div>
                      </div>
                      {/* Invisible ref marker to scroll to the active step */}
                      {isActive && <div ref={traceEndRef} />}
                    </div>
                  );
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ConsolePanel;
