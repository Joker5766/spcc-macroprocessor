import React, { useEffect, useState } from 'react';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import EditorPanel from './EditorPanel';
import ConsolePanel from './ConsolePanel';
import TableVisualizer from './TableVisualizer';
import { ArrowLeft, BookOpen, Zap, PlayCircle, Loader2 } from 'lucide-react';
import { useMacroStore } from '../store/useMacroStore';

interface SimulatorProps {
  onBack: () => void;
}

const Simulator: React.FC<SimulatorProps> = ({ onBack }) => {
  const { setSourceCode, isPlaying, isProcessing, stepForward, steps, currentStepIndex } = useMacroStore();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle animation playback
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        stepForward();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, stepForward]);

  const loadSample = (type: 'valid' | 'missing_finish' | 'undefined_macro') => {
    let code = '';
    switch(type) {
      case 'valid':
        code = `DEFINE SUM(A,B)\nSHOW A\nSHOW B\nFINISH\n\nSTART\nSUM(5,10)\nSTOP`;
        break;
      case 'missing_finish':
        code = `DEFINE TEST(X)\nSHOW X\n\nSTART\nTEST(5)\nSTOP`;
        break;
      case 'undefined_macro':
        code = `START\nUNKNOWN(1,2)\nSTOP`;
        break;
    }
    setSourceCode(code);
  };

  const currentPass = currentStepIndex >= 0 && currentStepIndex < steps.length ? steps[currentStepIndex].pass : null;

  return (
    <div className="h-screen w-full flex flex-col bg-[#050508] text-gray-200 overflow-hidden font-sans">
      {/* Navbar */}
      <header className="h-16 border-b border-gray-800 bg-[#0a0a0e] flex items-center justify-between px-6 shrink-0 relative z-20">
        <div className="flex items-center space-x-6">
          <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors group flex items-center space-x-2">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back</span>
          </button>
          
          <div className="h-6 w-px bg-gray-800" />
          
          <h1 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-400">
              <Zap className="w-5 h-5" />
            </div>
            MiniMacro <span className="text-gray-500 font-normal">IDE</span>
          </h1>

          {/* Status Indicators */}
          <div className="hidden md:flex items-center space-x-3 ml-8">
            <div className="flex items-center space-x-2 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-full text-xs font-medium">
              {isProcessing ? (
                <><Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin" /> <span>Compiling...</span></>
              ) : isPlaying ? (
                <><PlayCircle className="w-3.5 h-3.5 text-green-400 animate-pulse" /> <span>Running Animation</span></>
              ) : (
                <><div className="w-2 h-2 rounded-full bg-gray-500" /> <span>Idle</span></>
              )}
            </div>
            {currentPass && (
              <div className="flex items-center space-x-2 bg-purple-900/30 border border-purple-500/30 text-purple-300 px-3 py-1.5 rounded-full text-xs font-medium">
                Executed
              </div>
            )}
          </div>
        </div>
        
        {/* Sample Loaders */}
        <div className="flex items-center space-x-3">
          <div className="hidden lg:flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mr-2">Samples:</span>
            <button onClick={() => loadSample('valid')} className="px-3 py-1.5 bg-gray-900 hover:bg-gray-800 text-xs font-medium rounded-lg transition-colors border border-gray-800 text-green-400">Valid</button>
            <button onClick={() => loadSample('missing_finish')} className="px-3 py-1.5 bg-gray-900 hover:bg-gray-800 text-xs font-medium rounded-lg transition-colors border border-gray-800 text-orange-400">Missing FINISH</button>
            <button onClick={() => loadSample('undefined_macro')} className="px-3 py-1.5 bg-gray-900 hover:bg-gray-800 text-xs font-medium rounded-lg transition-colors border border-gray-800 text-red-400">Undefined</button>
          </div>

        </div>
      </header>

      {/* Main Resizable Layout */}
      <main className="flex-1 overflow-hidden p-2">
        <PanelGroup orientation={isMobile ? "vertical" : "horizontal"} className="h-full rounded-xl border border-gray-800 bg-[#0c0c11] shadow-2xl">
          {/* Left Column: Editor */}
          <Panel defaultSize={33} minSize={20} className="flex flex-col">
            <EditorPanel />
          </Panel>
          
          <PanelResizeHandle className="w-1.5 md:w-2 bg-gray-900 hover:bg-purple-500/50 transition-colors flex items-center justify-center group z-10">
            <div className="w-0.5 h-8 bg-gray-700 group-hover:bg-purple-400 rounded-full transition-colors" />
          </PanelResizeHandle>
          
          {/* Middle Column: Visualizer / Tables */}
          <Panel defaultSize={33} minSize={20} className="flex flex-col">
            <TableVisualizer />
          </Panel>
          
          <PanelResizeHandle className="w-1.5 md:w-2 bg-gray-900 hover:bg-purple-500/50 transition-colors flex items-center justify-center group z-10">
            <div className="w-0.5 h-8 bg-gray-700 group-hover:bg-purple-400 rounded-full transition-colors" />
          </PanelResizeHandle>
          
          {/* Right Column: Console / Output */}
          <Panel defaultSize={34} minSize={20} className="flex flex-col">
            <ConsolePanel />
          </Panel>
        </PanelGroup>
      </main>
    </div>
  );
};

export default Simulator;
