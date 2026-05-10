import React from 'react';
import Editor from '@monaco-editor/react';
import { Play, StepForward, StepBack, Pause, RotateCcw } from 'lucide-react';
import { useMacroStore } from '../store/useMacroStore';

const EditorPanel: React.FC = () => {
  const { sourceCode, setSourceCode, processCode, isProcessing, isPlaying, play, pause, stepForward, stepBackward, reset } = useMacroStore();

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setSourceCode(value);
    }
  };

  const handleProcess = () => {
    processCode();
  };

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50 bg-gray-800/80">
        <h2 className="text-lg font-semibold text-gray-200">Source Code</h2>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleProcess}
            disabled={isProcessing}
            className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>{isProcessing ? 'Processing...' : 'Process'}</span>
          </button>
          
          <div className="h-6 w-px bg-gray-700 mx-2" />
          
          <button onClick={stepBackward} className="p-1.5 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors" title="Step Back">
            <StepBack className="w-4 h-4" />
          </button>
          {isPlaying ? (
             <button onClick={pause} className="p-1.5 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors" title="Pause">
               <Pause className="w-4 h-4" />
             </button>
          ) : (
             <button onClick={play} className="p-1.5 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors" title="Play Animation">
               <Play className="w-4 h-4" />
             </button>
          )}
          <button onClick={stepForward} className="p-1.5 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors" title="Step Forward">
            <StepForward className="w-4 h-4" />
          </button>
          <button onClick={reset} className="p-1.5 hover:bg-gray-700 rounded-md text-gray-400 hover:text-white transition-colors ml-1" title="Reset">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden relative">
        <Editor
          height="100%"
          defaultLanguage="plaintext"
          theme="vs-dark"
          value={sourceCode}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: 'JetBrains Mono, monospace',
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
          }}
        />
      </div>
    </div>
  );
};

export default EditorPanel;
