import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Simulator from './components/Simulator';

function App() {
  const [showSimulator, setShowSimulator] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans selection:bg-purple-500/30">
      {showSimulator ? (
        <Simulator onBack={() => setShowSimulator(false)} />
      ) : (
        <LandingPage onOpenSimulator={() => setShowSimulator(true)} />
      )}
    </div>
  );
}

export default App;
