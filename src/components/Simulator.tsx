import React, { useEffect } from 'react';
import EditorPanel from './EditorPanel';
import ConsolePanel from './ConsolePanel';
import TableVisualizer from './TableVisualizer';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useMacroStore } from '../store/useMacroStore';

interface SimulatorProps {
  onBack: () => void;
}

const Simulator: React.FC<SimulatorProps> = ({ onBack }) => {
  const { setSourceCode, isPlaying, stepForward } = useMacroStore();

  // Handle animation playback
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        stepForward();
      }, 1000); // 1 step per second
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, stepForward]);

  const loadSample = (type: 'valid' | 'missing_finish' | 'undefined_macro') => {
    let code = '';
    switch (type) {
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

  return (
    <div className="h-screen w-full flex flex-col bg-[#0f1115]">
      {/* Navbar */}
      <header className="h-14 border-b border-gray-800 bg-[#161920] flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-gray-700" />
          <h1 className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400 tracking-wide uppercase flex items-center gap-2">
            MiniMacro <span className="text-gray-500 font-normal normal-case">Simulator</span>
          </h1>
        </div>

        {/* Sample Loaders */}
        <div className="flex items-center space-x-2">
          <BookOpen className="w-4 h-4 text-gray-500 mr-1" />
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mr-2">Load Sample:</span>
          <button onClick={() => loadSample('valid')} className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-xs font-medium rounded-md transition-colors border border-gray-700 text-green-400">Valid</button>
          <button onClick={() => loadSample('missing_finish')} className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-xs font-medium rounded-md transition-colors border border-gray-700 text-orange-400">Missing FINISH</button>
          <button onClick={() => loadSample('undefined_macro')} className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-xs font-medium rounded-md transition-colors border border-gray-700 text-red-400">Undefined</button>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="flex-1 min-h-0 overflow-hidden p-4 grid grid-cols-12 gap-4">
        {/* Left Column: Editor */}
        <div className="col-span-12 lg:col-span-4 min-h-0 h-full overflow-hidden">
          <EditorPanel />
        </div>

        {/* Middle Column: Visualizer / Tables */}
        <div className="col-span-12 lg:col-span-4 min-h-0 h-full overflow-hidden">
          <TableVisualizer />
        </div>

        {/* Right Column: Console / Output */}
        <div className="col-span-12 lg:col-span-4 min-h-0 h-full overflow-hidden">
          <ConsolePanel />
        </div>
      </main>
    </div>
  );
};

export default Simulator;
