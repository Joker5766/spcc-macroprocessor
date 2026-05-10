import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2, ArrowRight, Cpu, Layers, Terminal, AlertTriangle,
  Table2, PlayCircle, ShieldAlert,
  Zap, Database, LayoutTemplate
} from 'lucide-react';

interface LandingPageProps {
  onOpenSimulator: () => void;
}

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 p-6 rounded-2xl hover:border-purple-500/50 transition-all group"
  >
    <div className="bg-purple-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
      <Icon className="w-6 h-6 text-purple-400" />
    </div>
    <h3 className="text-xl font-bold text-gray-200 mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const ErrorCard = ({ title, desc, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className="bg-red-500/5 border border-red-500/20 p-5 rounded-xl flex items-start space-x-4 hover:bg-red-500/10 transition-colors"
  >
    <ShieldAlert className="w-6 h-6 text-red-400 shrink-0 mt-1" />
    <div>
      <h4 className="text-red-300 font-semibold mb-1">{title}</h4>
      <p className="text-red-400/70 text-sm">{desc}</p>
    </div>
  </motion.div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onOpenSimulator }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0e] text-gray-100 selection:bg-purple-500/30 overflow-x-hidden font-sans">

      {/* Background Gradients */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />

      {/* Navbar Placeholder */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-200">MiniMacro</span>
        </div>
        <a href="https://github.com/Joker5766/spcc-macroprocessor" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2 text-sm font-medium">
          <Code2 className="w-5 h-5" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 max-w-6xl mx-auto flex flex-col items-center text-center z-10 min-h-[90vh] justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full mb-8"
        >
          <Zap className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">MiniMacro Architecture</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight"
        >
          Two-Pass Macro <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
            Processor Simulator
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
        >
          An interactive educational IDE designed to visualize Pass 1 and Pass 2 of macro processing. Watch as MNT and MDT tables are generated in real-time, and observe accurate positional parameter expansion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onOpenSimulator}
            className="w-full sm:w-auto group relative flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-white/5 to-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Code2 className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Launch Simulator</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#features"
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-xl font-bold text-gray-300 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-gray-600 transition-all duration-300"
          >
            View Features
          </a>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">Powerful Visualization Tools</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to understand the intricate workings of a systems programming macro processor.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Layers} title="Two-Pass Architecture" delay={0.1}
            desc="Accurate simulation of Pass 1 (Definition) and Pass 2 (Expansion) clearly separated in the execution trace."
          />
          <FeatureCard
            icon={Table2} title="MNT & MDT Tracking" delay={0.2}
            desc="Live, visual updates of the Macro Name Table and Macro Definition Table as your code is processed."
          />
          <FeatureCard
            icon={PlayCircle} title="Step-by-Step Animation" delay={0.3}
            desc="Watch the processor iterate through your source code line by line with adjustable playback speeds."
          />
          <FeatureCard
            icon={Code2} title="Monaco Editor Integration" delay={0.4}
            desc="A professional-grade code editor featuring line numbers, syntax highlighting, and smooth scrolling."
          />
          <FeatureCard
            icon={Terminal} title="Interactive Console" delay={0.5}
            desc="A dedicated output panel showing the final expanded source code alongside a detailed execution trace."
          />
          <FeatureCard
            icon={AlertTriangle} title="Robust Error Handling" delay={0.6}
            desc="Real-time detection of syntax errors, duplicate macros, parameter mismatches, and more with smart suggestions."
          />
        </div>
      </section>

      {/* How It Works (Flow) */}
      <section className="py-24 px-4 max-w-5xl mx-auto relative z-10">
        <div className="bg-gray-800/30 border border-gray-700/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />

          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400">The lifecycle of a MiniMacro program.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="flex flex-col items-center text-center max-w-[200px]">
              <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center mb-4 text-purple-400 shadow-lg shadow-purple-500/10">
                <Code2 className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-gray-200">Source Code</h4>
              <p className="text-xs text-gray-500 mt-2">Raw input with DEFINE and macro calls.</p>
            </div>

            <div className="h-10 w-px md:h-px md:w-16 bg-gradient-to-b md:bg-gradient-to-r from-purple-500/50 to-blue-500/50 my-4 md:my-0" />

            <div className="flex flex-col items-center text-center max-w-[200px]">
              <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center mb-4 text-blue-400 shadow-lg shadow-blue-500/10">
                <Database className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-gray-200">Pass 1</h4>
              <p className="text-xs text-gray-500 mt-2">Builds MNT and MDT, removes definitions.</p>
            </div>

            <div className="h-10 w-px md:h-px md:w-16 bg-gradient-to-b md:bg-gradient-to-r from-blue-500/50 to-cyan-500/50 my-4 md:my-0" />

            <div className="flex flex-col items-center text-center max-w-[200px]">
              <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center mb-4 text-cyan-400 shadow-lg shadow-cyan-500/10">
                <LayoutTemplate className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-gray-200">Pass 2</h4>
              <p className="text-xs text-gray-500 mt-2">Expands macro calls using MNT/MDT pointers.</p>
            </div>

            <div className="h-10 w-px md:h-px md:w-16 bg-gradient-to-b md:bg-gradient-to-r from-cyan-500/50 to-green-500/50 my-4 md:my-0" />

            <div className="flex flex-col items-center text-center max-w-[200px]">
              <div className="w-16 h-16 bg-gray-800 border border-gray-700 rounded-2xl flex items-center justify-center mb-4 text-green-400 shadow-lg shadow-green-500/10">
                <Terminal className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-gray-200">Final Output</h4>
              <p className="text-xs text-gray-500 mt-2">Expanded, ready-to-assemble source code.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Errors Section */}
      <section className="py-24 px-4 max-w-6xl mx-auto relative z-10 border-t border-gray-800">
        <div className="flex flex-col md:flex-row items-start gap-12">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl font-bold mb-4">Smart Error Detection</h2>
            <p className="text-gray-400 mb-6">The simulator actively watches for logical and structural faults in your MiniMacro code, helping you understand compiler-level validations.</p>
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
              <p className="text-sm text-purple-300 font-medium">Errors show up immediately in the Console Panel alongside suggested fixes.</p>
            </div>
          </div>
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ErrorCard title="Undefined Macro" desc="Calling a macro that hasn't been defined in Pass 1." delay={0.1} />
            <ErrorCard title="Parameter Mismatch" desc="Passing fewer or more arguments than expected." delay={0.2} />
            <ErrorCard title="Missing FINISH" desc="Forgetting to close a macro DEFINE block." delay={0.3} />
            <ErrorCard title="Duplicate Macro" desc="Defining a macro name that already exists in MNT." delay={0.4} />
            <ErrorCard title="Nested Macro" desc="Attempting to DEFINE a macro inside another DEFINE." delay={0.5} />
            <ErrorCard title="Syntax Error" desc="Malformed DEFINE statements or invalid signatures." delay={0.6} />
          </div>
        </div>
      </section>

      {/* Tech Stack
      <section className="py-12 bg-gray-900/50 border-y border-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-blue-400">React</span></div>
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-blue-500">TypeScript</span></div>
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-cyan-400">Tailwind CSS</span></div>
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-purple-500">Framer Motion</span></div>
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-green-500">Zustand</span></div>
          <div className="flex items-center space-x-2 font-bold text-lg"><span className="text-orange-400">Monaco Editor</span></div>
        </div>
      </section> */}

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800 relative z-10 bg-[#050508]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Cpu className="w-5 h-5 text-purple-500" />
            <span className="font-semibold text-gray-300 text-base">MiniMacro Simulator</span>
          </div>
          <p>© {new Date().getFullYear()} SPCC Mini Project. Designed for Educational Purposes.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-purple-400 transition-colors cursor-pointer">SPCC Project Build</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
