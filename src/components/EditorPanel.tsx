import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, StepForward, StepBack, Pause, RotateCcw, Copy, Check } from 'lucide-react';
import { useMacroStore } from '../store/useMacroStore';

const EditorPanel: React.FC = () => {
  const { 
    sourceCode, setSourceCode, processCode, isProcessing, 
    isPlaying, play, pause, stepForward, stepBackward, reset
  } = useMacroStore();
  const [copied, setCopied] = useState(false);

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) setSourceCode(value);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(sourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };



  return (
    <div className="flex flex-col h-full bg-[#0a0a0e]">
      <div className="flex items-center justify-between p-3 border-b border-gray-800 bg-[#121218]">
        <div className="flex items-center space-x-3">
          <h2 className="text-sm font-semibold text-gray-200">Source.mm</h2>
          <button onClick={copyCode} className="text-gray-500 hover:text-gray-300 transition-colors" title="Copy Code">
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        
        <div className="flex items-center space-x-2">


          <button 
            onClick={processCode}
            disabled={isProcessing}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
          >
            <Play className="w-3.5 h-3.5" fill="currentColor" />
            <span>{isProcessing ? 'Processing...' : 'Run'}</span>
          </button>
          
          <div className="h-5 w-px bg-gray-700 mx-1" />
          
          <div className="flex bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
            <button onClick={stepBackward} className="p-1.5 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors" title="Step Back">
              <StepBack className="w-4 h-4" />
            </button>
            {isPlaying ? (
               <button onClick={pause} className="p-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 transition-colors" title="Pause">
                 <Pause className="w-4 h-4" fill="currentColor" />
               </button>
            ) : (
               <button onClick={play} className="p-1.5 hover:bg-gray-800 text-gray-400 hover:text-green-400 transition-colors" title="Play Animation">
                 <Play className="w-4 h-4" />
               </button>
            )}
            <button onClick={stepForward} className="p-1.5 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors" title="Step Forward">
              <StepForward className="w-4 h-4" />
            </button>
          </div>

          <button onClick={reset} className="p-1.5 bg-gray-900 border border-gray-800 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-red-400 transition-colors ml-1" title="Reset Simulation">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 relative">
        <Editor
          height="100%"
          defaultLanguage="plaintext"
          theme="vs-dark"
          value={sourceCode}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            lineNumbersMinChars: 3,
            renderLineHighlight: 'all',
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8
            }
          }}
        />
      </div>
    </div>
  );
};

export default EditorPanel;
