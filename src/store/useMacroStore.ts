import { create } from 'zustand';
import { processMacro } from '../services/macroProcessor';

export interface MNTEntry {
  index: number;
  name: string;
  pp: number;
  kp: number;
  mdtp: number;
  kpdtp: number;
}

export interface MDTEntry {
  index: number;
  definition: string;
}

export interface ExecutionStep {
  lineNumber: number;
  lineContent: string;
  pass: number;
  action: string;
  description: string;
}

export interface CompilerError {
  lineNumber: number;
  type: string;
  message: string;
  suggestedFix: string;
}

export interface ProcessResponse {
  expandedCode: string;
  mnt: MNTEntry[];
  mdt: MDTEntry[];
  steps: ExecutionStep[];
  errors: CompilerError[];
  success: boolean;
}

interface MacroState {
  sourceCode: string;
  expandedCode: string;
  mnt: MNTEntry[];
  mdt: MDTEntry[];
  steps: ExecutionStep[];
  errors: CompilerError[];
  currentStepIndex: number;
  isPlaying: boolean;
  isProcessing: boolean;
  
  setSourceCode: (code: string) => void;
  processCode: () => Promise<void>;
  stepForward: () => void;
  stepBackward: () => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
}

export const useMacroStore = create<MacroState>((set, get) => ({
  sourceCode: 'START\n\nSTOP',
  expandedCode: '',
  mnt: [],
  mdt: [],
  steps: [],
  errors: [],
  currentStepIndex: -1,
  isPlaying: false,
  isProcessing: false,

  setSourceCode: (code) => set({ sourceCode: code }),

  processCode: async () => {
    set({ isProcessing: true, errors: [], currentStepIndex: -1, isPlaying: false });
    
    // Yield to the event loop so the UI can update the 'isProcessing' state
    await new Promise(resolve => setTimeout(resolve, 50));
    
    try {
      const data = processMacro(get().sourceCode);
      
      set({
        expandedCode: data.expandedCode || '',
        mnt: data.mnt || [],
        mdt: data.mdt || [],
        steps: data.steps || [],
        errors: data.errors || [],
        isProcessing: false,
        currentStepIndex: data.steps && data.steps.length > 0 ? 0 : -1,
      });
    } catch (error) {
      set({ 
        isProcessing: false, 
        errors: [{ lineNumber: -1, type: 'ProcessingError', message: 'An unexpected error occurred during processing', suggestedFix: 'Check your macro definitions for syntax errors' }]
      });
    }
  },

  stepForward: () => {
    const { currentStepIndex, steps } = get();
    if (currentStepIndex < steps.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
    } else {
      set({ isPlaying: false });
    }
  },

  stepBackward: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1 });
    }
  },

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  reset: () => set({ 
    expandedCode: '', 
    mnt: [], 
    mdt: [], 
    steps: [], 
    errors: [], 
    currentStepIndex: -1, 
    isPlaying: false 
  }),
}));
