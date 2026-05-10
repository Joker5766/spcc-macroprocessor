import React, { useState } from 'react';
import { useMacroStore } from '../store/useMacroStore';
import { Terminal, AlertCircle, FileCode2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ConsolePanel: React.FC = () => {
  const { expandedCode, errors, steps, currentStepIndex } = useMacroStore();
  const [activeTab, setActiveTab] = useState<'output' | 'errors' | 'trace'>('output');

  // current step info not used

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="flex items-center space-x-1 p-2 border-b border-gray-700/50 bg-gray-800/80 overflow-x-auto">
        <button
          onClick={() => setActiveTab('output')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'output' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Output</span>
        </button>
        <button
          onClick={() => setActiveTab('errors')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'errors' ? 'bg-red-500/20 text-red-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          <span>Errors</span>
          {errors.length > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full ml-2">
              {errors.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('trace')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'trace' ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
          }`}
        >
          <FileCode2 className="w-4 h-4" />
          <span>Execution Trace</span>
        </button>
      </div>

      <div className="flex-1 min-h-0 p-4 overflow-y-auto font-mono text-sm">
        <AnimatePresence mode="wait">
          {activeTab === 'output' && (
            <motion.div
              key="output"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-300 whitespace-pre-wrap"
            >
              {expandedCode || <span className="text-gray-600 italic">No output yet. Run the processor to see expanded code.</span>}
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
                <span className="text-green-500 italic flex items-center"><AlertCircle className="w-4 h-4 mr-2" /> No errors found!</span>
              ) : (
                errors.map((err, i) => (
                  <div key={i} className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2 text-red-400 font-semibold mb-1">
                        <AlertCircle className="w-4 h-4" />
                        <span>{err.type}</span>
                        {err.lineNumber > 0 && <span className="text-gray-400 text-xs font-normal">Line: {err.lineNumber}</span>}
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-2">{err.message}</p>
                    <p className="text-gray-500 text-xs">💡 Suggestion: {err.suggestedFix}</p>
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
              className="space-y-1"
            >
              {steps.length === 0 ? (
                <span className="text-gray-600 italic">Execution trace will appear here.</span>
              ) : (
                steps.map((step, i) => (
                  <div 
                    key={i} 
                    className={`px-2 py-1.5 rounded transition-colors ${i === currentStepIndex ? 'bg-blue-500/20 border-l-2 border-blue-500' : 'hover:bg-gray-800/50 border-l-2 border-transparent'}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-purple-400 font-bold w-16 text-xs">Pass {step.pass}</span>
                      <span className="text-gray-300 flex-1 truncate ml-2">{step.action}</span>
                      {step.lineNumber > 0 && <span className="text-gray-500 text-xs">L{step.lineNumber}</span>}
                    </div>
                    {i === currentStepIndex && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-1 text-xs text-gray-400 ml-18"
                      >
                        {step.description}: <span className="text-blue-300">{step.lineContent}</span>
                      </motion.div>
                    )}
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ConsolePanel;
