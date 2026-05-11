import type {
  MNTEntry,
  ProcessResponse
} from '../store/useMacroStore';

export function processMacro(sourceCode: string): ProcessResponse {
  const response: ProcessResponse = {
    expandedCode: '',
    mnt: [],
    mdt: [],
    steps: [],
    errors: [],
    success: false
  };

  const sourceLines = sourceCode.split(/\r?\n/);

  // Pass 1
  const intermediateCode = runPass1(sourceLines, response);

  const hasCriticalErrors = response.errors.some(
    err => err.type === 'MissingFinish'
  );

  if (hasCriticalErrors) {
    response.success = false;
    return response;
  }

  // Pass 2
  const finalCode = runPass2(intermediateCode, response);

  if (response.errors.length > 0) {
    response.success = false;
    return response;
  }

  response.expandedCode = finalCode.join('\n');
  response.success = true;
  return response;
}

function runPass1(sourceLines: string[], response: ProcessResponse): string[] {
  const intermediateCode: string[] = [];
  let insideMacro = false;
  let mdtIndex = 0;
  let mntIndex = 0;
  let currentMacroName = '';
  let waitingForMacroHeader = false;
  const currentParameters: string[] = [];

  for (let i = 0; i < sourceLines.length; i++) {
    const line = sourceLines[i].trim();
    const lineNumber = i + 1;

    if (line.length === 0) continue;

    response.steps.push({
      lineNumber,
      lineContent: line,
      pass: 1,
      action: 'Read line',
      description: 'Reading source line'
    });

    if (line === 'DEFINE') {
      if (insideMacro) {
        addError(
          response,
          lineNumber,
          'NestedMacro',
          'Nested macros are not allowed.',
          'Remove inner DEFINE block.'
        );
        insideMacro = false;
        continue;
      }

      waitingForMacroHeader = true;
      continue;

    } else if (
      /^DEFINE\s+[A-Za-z0-9_]+\s*\(.*\)$/.test(line) ||
      (waitingForMacroHeader && /^[A-Za-z0-9_]+\s*\(.*\)$/.test(line))
    ) {

      let macroLine = line;

      if (waitingForMacroHeader) {
        macroLine = `DEFINE ${line}`;
        waitingForMacroHeader = false;
      }

      if (insideMacro) {
        addError(
          response,
          lineNumber,
          'NestedMacro',
          'Nested macros are not allowed.',
          'Remove inner DEFINE block.'
        );
        insideMacro = false;
        continue;
      }

      insideMacro = true;

      const p = /DEFINE\s+([A-Za-z0-9_]+)\s*\((.*)\)/;
      const m = macroLine.match(p);

      if (m) {
        currentMacroName = m[1];
        const paramStr = m[2].trim();

        currentParameters.length = 0;
        let ppCount = 0;

        if (paramStr.length > 0) {
          const params = paramStr.split(',');

          for (const param of params) {
            currentParameters.push(param.trim());
            ppCount++;
          }
        }

        const isDuplicate = response.mnt.some(
          (e) => e.name === currentMacroName
        );

        if (isDuplicate) {
          addError(
            response,
            lineNumber,
            'DuplicateMacro',
            `Macro '${currentMacroName}' is already defined.`,
            'Rename or remove duplicate macro.'
          );
        } else {
          const mntEntry: MNTEntry = {
            index: mntIndex++,
            name: currentMacroName,
            pp: ppCount,
            kp: 0,
            mdtp: mdtIndex,
            kpdtp: 0
          };

          response.mnt.push(mntEntry);

          response.steps.push({
            lineNumber,
            lineContent: macroLine,
            pass: 1,
            action: 'Added to MNT',
            description: `Created MNT entry for ${currentMacroName}`
          });
        }

      } else {
        addError(
          response,
          lineNumber,
          'SyntaxError',
          'Invalid DEFINE syntax.',
          'Use format: DEFINE NAME(PARAM1, PARAM2)'
        );
      }
    } else if (line === 'FINISH') {
      if (!insideMacro) {
        addError(response, lineNumber, 'SyntaxError', 'FINISH without DEFINE.', 'Remove FINISH or add a corresponding DEFINE.');
      } else {
        insideMacro = false;
        response.mdt.push({ index: mdtIndex++, definition: line });
        response.steps.push({
          lineNumber,
          lineContent: line,
          pass: 1,
          action: 'Added to MDT',
          description: 'Stored FINISH in MDT'
        });
        currentMacroName = '';
      }
    } else if (insideMacro) {
      let mdtLine = line;
      for (let pIndex = 0; pIndex < currentParameters.length; pIndex++) {
        const param = currentParameters[pIndex];
        const regex = new RegExp(`\\b${param}\\b`, 'g');
        mdtLine = mdtLine.replace(regex, `#${pIndex + 1}`);
      }
      response.mdt.push({ index: mdtIndex++, definition: mdtLine });
      response.steps.push({
        lineNumber,
        lineContent: line,
        pass: 1,
        action: 'Added to MDT',
        description: 'Stored macro body line'
      });
    } else {
      // Outside macro definition
      intermediateCode.push(line);
    }
  }

  if (insideMacro) {
    addError(response, sourceLines.length, 'MissingFinish', `Missing FINISH for macro '${currentMacroName}'.`, 'Add FINISH at the end of the macro.');
  }

  return intermediateCode;
}

function runPass2(intermediateCode: string[], response: ProcessResponse): string[] {
  const finalCode: string[] = [];

  for (let i = 0; i < intermediateCode.length; i++) {
    const line = intermediateCode[i];
    response.steps.push({
      lineNumber: -1,
      lineContent: line,
      pass: 2,
      action: 'Read intermediate line',
      description: 'Processing for expansion'
    });

    // Check if line is a macro call
    // E.g., SUM(5,10)
    const callPattern = /^([A-Za-z0-9_]+)\s*\((.*)\)$/;
    const callMatcher = line.match(callPattern);

    if (callMatcher) {
      const macroName = callMatcher[1];
      const argStr = callMatcher[2].trim();

      const mntEntry = response.mnt.find((m) => m.name === macroName);

      if (mntEntry) {
        const actualParams = argStr.length === 0 ? [] : argStr.split(',').map(p => p.trim());

        if (actualParams.length !== mntEntry.pp) {
          addError(response, -1, 'ParameterMismatch', `Incorrect number of parameters for macro '${macroName}'. Expected ${mntEntry.pp}, got ${actualParams.length}.`, 'Check macro definition.');
          continue;
        }

        response.steps.push({
          lineNumber: -1,
          lineContent: line,
          pass: 2,
          action: 'Macro Call Detected',
          description: `Expanding macro ${macroName}`
        });

        // Expand macro
        let mdtPtr = mntEntry.mdtp;
        while (mdtPtr < response.mdt.length) {
          const mdtLine = response.mdt[mdtPtr].definition;
          if (mdtLine === 'FINISH') {
            break;
          }

          // Substitute parameters
          let expandedLine = mdtLine;
          for (let pIndex = 0; pIndex < actualParams.length; pIndex++) {
            expandedLine = expandedLine.replace(new RegExp(`#${pIndex + 1}`, 'g'), actualParams[pIndex]);
          }

          finalCode.push(expandedLine);
          response.steps.push({
            lineNumber: -1,
            lineContent: expandedLine,
            pass: 2,
            action: 'Macro Expansion',
            description: 'Generated expanded line'
          });
          mdtPtr++;
        }
      } else {
        addError(response, -1, 'UndefinedMacro', `Macro '${macroName}' is not defined.`, 'Define the macro before using it.');
      }
    } else {
      finalCode.push(line);
    }
  }

  return finalCode;
}

function addError(response: ProcessResponse, lineNumber: number, type: string, message: string, suggestedFix: string) {
  response.errors.push({
    lineNumber,
    type,
    message,
    suggestedFix
  });
}