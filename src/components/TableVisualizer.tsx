import React from 'react';
import { useMacroStore } from '../store/useMacroStore';
import { Table, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const TableVisualizer: React.FC = () => {
  const { mnt, mdt } = useMacroStore();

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
      headStyles: { fillColor: [147, 51, 234] } // Purple-600
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 40;
    
    doc.text('Macro Definition Table (MDT)', 14, finalY + 15);
    
    autoTable(doc, {
      startY: finalY + 20,
      head: [['Index', 'Definition']],
      body: mdt.map(entry => [entry.index, entry.definition]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] } // Blue-500
    });
    
    doc.save('macro_tables.pdf');
  };

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50 bg-gray-800/80">
        <div className="flex items-center space-x-2">
          <Table className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-gray-200">Data Structures</h2>
        </div>
        <button 
          onClick={exportPDF}
          disabled={mnt.length === 0 && mdt.length === 0}
          className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          title="Export as PDF"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-6">
        {/* MNT Table */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-2">Macro Name Table (MNT)</h3>
          <div className="rounded-lg border border-gray-700 overflow-hidden">
            <table className="w-full text-sm text-left text-gray-300">
              <thead className="text-xs text-gray-400 uppercase bg-gray-800/80">
                <tr>
                  <th className="px-4 py-2">Index</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">PP</th>
                  <th className="px-4 py-2">MDT Ptr</th>
                </tr>
              </thead>
              <tbody>
                {mnt.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-4 text-center text-gray-500 italic">MNT is empty</td>
                  </tr>
                ) : (
                  mnt.map((entry, idx) => (
                    <tr key={idx} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                      <td className="px-4 py-2 text-purple-400 font-mono">{entry.index}</td>
                      <td className="px-4 py-2 font-semibold text-gray-200">{entry.name}</td>
                      <td className="px-4 py-2">{entry.pp}</td>
                      <td className="px-4 py-2 font-mono text-blue-400">{entry.mdtp}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* MDT Table */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-2">Macro Definition Table (MDT)</h3>
          <div className="rounded-lg border border-gray-700 overflow-hidden">
            <table className="w-full text-sm text-left text-gray-300">
              <thead className="text-xs text-gray-400 uppercase bg-gray-800/80">
                <tr>
                  <th className="px-4 py-2 w-20">Index</th>
                  <th className="px-4 py-2">Definition Line</th>
                </tr>
              </thead>
              <tbody>
                {mdt.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="px-4 py-4 text-center text-gray-500 italic">MDT is empty</td>
                  </tr>
                ) : (
                  mdt.map((entry, idx) => (
                    <tr key={idx} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                      <td className="px-4 py-2 text-blue-400 font-mono">{entry.index}</td>
                      <td className="px-4 py-2 font-mono text-gray-300">{entry.definition}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableVisualizer;
