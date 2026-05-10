import React, { useState } from 'react';
import { useMacroStore } from '../store/useMacroStore';
import { Download, Database, Info } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const TableVisualizer: React.FC = () => {
  const { mnt, mdt } = useMacroStore();
  const [activeTab, setActiveTab] = useState<'MNT' | 'MDT'>('MNT');

  const totalParams = mnt.reduce((sum, entry) => sum + entry.pp, 0);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Macro Processor Tables', 14, 22);
    
    doc.setFontSize(14);
    doc.text('Macro Name Table (MNT)', 14, 35);
    autoTable(doc, {
      startY: 40,
      head: [['Index', 'Name', '# PP', 'MDT Ptr']],
      body: mnt.map(entry => [entry.index, entry.name, entry.pp, entry.mdtp]),
      theme: 'grid',
      headStyles: { fillColor: [147, 51, 234] }
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 40;
    doc.text('Macro Definition Table (MDT)', 14, finalY + 15);
    autoTable(doc, {
      startY: finalY + 20,
      head: [['Index', 'Definition']],
      body: mdt.map(entry => [entry.index, entry.definition]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] }
    });
    
    doc.save('macro_tables.pdf');
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0e] border-x border-gray-800">
      <div className="flex flex-col border-b border-gray-800 bg-[#121218] shrink-0">
        <div className="flex items-center justify-between p-3 border-b border-gray-800/50">
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-blue-400" />
            <h2 className="text-sm font-semibold text-gray-200">Data Structures</h2>
          </div>
          <button 
            onClick={exportPDF}
            disabled={mnt.length === 0 && mdt.length === 0}
            className="flex items-center space-x-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 px-2.5 py-1 rounded-md text-xs font-medium transition-colors disabled:opacity-50 border border-gray-700"
            title="Export Tables to PDF"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-px bg-gray-800 text-center">
          <div className="bg-[#0a0a0e] py-2 flex flex-col items-center">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">Macros</span>
            <span className="text-sm font-mono text-purple-400">{mnt.length}</span>
          </div>
          <div className="bg-[#0a0a0e] py-2 flex flex-col items-center">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">MDT Lines</span>
            <span className="text-sm font-mono text-blue-400">{mdt.length}</span>
          </div>
          <div className="bg-[#0a0a0e] py-2 flex flex-col items-center">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">Total Params</span>
            <span className="text-sm font-mono text-cyan-400">{totalParams}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-2 pt-2 gap-1 bg-[#121218]">
          <button
            onClick={() => setActiveTab('MNT')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-t-lg transition-colors border-t border-x ${activeTab === 'MNT' ? 'bg-[#0a0a0e] text-purple-400 border-purple-500/30' : 'bg-gray-900/50 text-gray-500 border-transparent hover:text-gray-300 hover:bg-gray-800'}`}
          >
            MNT
          </button>
          <button
            onClick={() => setActiveTab('MDT')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-t-lg transition-colors border-t border-x ${activeTab === 'MDT' ? 'bg-[#0a0a0e] text-blue-400 border-blue-500/30' : 'bg-gray-900/50 text-gray-500 border-transparent hover:text-gray-300 hover:bg-gray-800'}`}
          >
            MDT
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-3">
        {activeTab === 'MNT' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="text-gray-400 font-medium">Macro Name Table</span>
              <div className="group relative cursor-help">
                <Info className="w-4 h-4 text-gray-500 hover:text-purple-400 transition-colors" />
                <div className="absolute right-0 w-48 p-2 bg-gray-800 border border-gray-700 rounded-md text-[10px] text-gray-300 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 top-full mt-1">
                  MNT stores the name, parameter count, and a pointer to the macro's definition in the MDT.
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-gray-800 overflow-hidden bg-gray-900/50">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-800 text-gray-400 uppercase font-semibold">
                  <tr>
                    <th className="px-3 py-2 w-12 text-center">#</th>
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2 text-center">PP</th>
                    <th className="px-3 py-2 text-center">MDT Ptr</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {mnt.length === 0 ? (
                    <tr><td colSpan={4} className="px-3 py-6 text-center text-gray-600 italic">No macros defined yet.</td></tr>
                  ) : mnt.map((entry, idx) => (
                    <tr key={idx} className="hover:bg-purple-500/5 transition-colors group">
                      <td className="px-3 py-2 text-center text-gray-500 font-mono group-hover:text-purple-400">{entry.index}</td>
                      <td className="px-3 py-2 font-bold text-gray-300">{entry.name}</td>
                      <td className="px-3 py-2 text-center text-cyan-400/80 font-mono">{entry.pp}</td>
                      <td className="px-3 py-2 text-center text-blue-400 font-mono">{entry.mdtp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'MDT' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="text-gray-400 font-medium">Macro Definition Table</span>
              <div className="group relative cursor-help">
                <Info className="w-4 h-4 text-gray-500 hover:text-blue-400 transition-colors" />
                <div className="absolute right-0 w-48 p-2 bg-gray-800 border border-gray-700 rounded-md text-[10px] text-gray-300 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 top-full mt-1">
                  MDT sequentially stores all lines of a macro definition, replacing parameters with positional indices (#1, #2).
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-gray-800 overflow-hidden bg-gray-900/50">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-gray-800 text-gray-400 uppercase font-sans font-semibold">
                  <tr>
                    <th className="px-3 py-2 w-12 text-center">#</th>
                    <th className="px-3 py-2">Definition Line</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {mdt.length === 0 ? (
                    <tr><td colSpan={2} className="px-3 py-6 text-center font-sans text-gray-600 italic">MDT is empty.</td></tr>
                  ) : mdt.map((entry, idx) => (
                    <tr key={idx} className="hover:bg-blue-500/5 transition-colors group">
                      <td className="px-3 py-2 text-center text-gray-500 group-hover:text-blue-400">{entry.index}</td>
                      <td className="px-3 py-2 text-gray-300">
                        {entry.definition.split(/(#\d+)/).map((part, i) => 
                          part.match(/#\d+/) ? <span key={i} className="text-cyan-400 font-bold">{part}</span> : part
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableVisualizer;
