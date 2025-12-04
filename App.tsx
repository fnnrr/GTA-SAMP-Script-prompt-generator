
import React, { useState, useCallback } from 'react';
import { ScriptDetails, ScriptType, Platform, TriggerType, PromptContent } from './types';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { PromptOutput } from './components/PromptOutput';

const initialScriptDetails: ScriptDetails = {
  scriptName: '',
  scriptType: ScriptType.LUA,
  platform: [],
  purpose: '',
  triggerType: [],
  triggerDetails: '',
  features: '',
  dependencies: '',
  configuration: '',
  exampleUsage: '',
  uiElements: '',
  errorHandling: '',
  optimizations: '',
  notes: '',
};

function App() {
  const [scriptDetails, setScriptDetails] = useState<ScriptDetails>(initialScriptDetails);
  const [generatedPrompt, setGeneratedPrompt] = useState<PromptContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setScriptDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  }, []);

  const handleCheckboxChange = useCallback((name: keyof ScriptDetails, value: string, isChecked: boolean) => {
    setScriptDetails((prevDetails) => {
      const currentArray = prevDetails[name] as string[];
      if (isChecked) {
        return {
          ...prevDetails,
          [name]: [...new Set([...currentArray, value])],
        };
      } else {
        return {
          ...prevDetails,
          [name]: currentArray.filter((item) => item !== value),
        };
      }
    });
  }, []);


  const generatePrompt = useCallback(() => {
    setIsLoading(true);
    // Simulate API call or complex generation logic
    setTimeout(() => {
      const {
        scriptName,
        scriptType,
        platform,
        purpose,
        triggerType,
        triggerDetails,
        features,
        dependencies,
        configuration,
        exampleUsage,
        uiElements,
        errorHandling,
        optimizations,
        notes,
      } = scriptDetails;

      const formatBulletPoints = (text: string) => text.split('\n').map(line => line.trim()).filter(line => line.length > 0).map(line => `- ${line}`).join('\n');

      const formattedFeatures = formatBulletPoints(features);

      // Auto-suggest Dependencies Logic
      let suggestedDeps: Set<string> = new Set();
      const currentDeps = dependencies.split('\n').map(d => d.trim()).filter(d => d.length > 0);
      currentDeps.forEach(dep => suggestedDeps.add(dep)); // Add user's dependencies first

      if (scriptType === ScriptType.LUA) {
        if (platform.includes(Platform.PC_MOONLOADER)) {
          suggestedDeps.add('Moonloader (PC)');
        }
        if (platform.includes(Platform.MOBILE_MONETLOADER)) {
          suggestedDeps.add('Monetloader (Mobile)');
        }
        if (uiElements.length > 0) {
          suggestedDeps.add('mimgui (for custom UI)');
          suggestedDeps.add('fawesome (for icons, if needed)');
        }
        if (configuration.toLowerCase().includes('json')) {
            suggestedDeps.add('lua-json (for JSON parsing)');
        }
      } else if (scriptType === ScriptType.CLEO) {
        suggestedDeps.add('CLEO 4');
        suggestedDeps.add('SAMPFUNCS (for SAMP specific functions)');
        suggestedDeps.add('Sanny Builder (IDE/Compiler)'); // New suggestion for CLEO
      } else if (scriptType === ScriptType.ASI) {
        suggestedDeps.add('ASI Loader (e.g., Ultimate ASI Loader)'); // New suggestion for ASI
        suggestedDeps.add('Microsoft Visual C++ Redistributable (runtime)'); // New suggestion for ASI
        if (platform.includes(Platform.PC_MOONLOADER)) {
          suggestedDeps.add('SAMPFUNCS (if interacting with SAMP)');
        }
      }

      const combinedDependencies = Array.from(suggestedDeps).filter(dep => dep.length > 0).join('\n');
      const finalFormattedDependencies = formatBulletPoints(combinedDependencies);

      const formattedConfiguration = formatBulletPoints(configuration);
      const formattedUiElements = formatBulletPoints(uiElements);
      const formattedErrorHandling = formatBulletPoints(errorHandling);
      const formattedOptimizations = formatBulletPoints(optimizations);
      const formattedNotes = formatBulletPoints(notes);

      const rawPrompt = `
**SCRIPT PROJECT PROMPT: ${scriptName}**

---
**1. Overview**
- **Script Name:** ${scriptName}
- **Script Type:** ${scriptType.toUpperCase()}
- **Target Platform:** ${platform.length > 0 ? platform.map(p => p === Platform.PC_MOONLOADER ? 'PC (Moonloader)' : 'Mobile (Monetloader)').join(' & ') : 'N/A'}
- **Purpose/Goal:**
  ${purpose}

---
**2. Activation & Trigger**
- **Trigger Mechanism:** ${triggerType.length > 0 ? triggerType.map(type => type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')).join(' & ') : 'N/A'}
- **Trigger Details:** ${triggerDetails || 'N/A'}
  *(e.g., chat command, key press, specific game event, automatic execution)*

---
**3. Key Features & Functionality**
Provide a detailed list of what the script should do.
${formattedFeatures.length > 0 ? formattedFeatures : '- (No specific features listed yet)'}

---
**4. User Interface (UI) Elements**
Describe any in-game UI components the script should utilize.
${formattedUiElements.length > 0 ? formattedUiElements : '- No specific UI elements required.'}

---
**5. Dependencies & Requirements**
List any external libraries, plugins, or other scripts this project relies on.
${finalFormattedDependencies.length > 0 ? finalFormattedDependencies : '- No external dependencies mentioned.'}

---
**6. Configuration Options**
What settings should be user-configurable?
${formattedConfiguration.length > 0 ? formattedConfiguration : '- No specific configuration options mentioned.'}

---
**7. Error Handling & Robustness**
How should the script gracefully handle errors, unexpected game states, or invalid user input?
${formattedErrorHandling.length > 0 ? formattedErrorHandling : '- Basic error handling; default behavior for unexpected situations.'}

---
**8. Performance & Optimizations**
Any specific requirements or considerations for script performance and resource usage?
${formattedOptimizations.length > 0 ? formattedOptimizations : '- Standard performance; avoid excessive resource usage.'}

---
**9. Example Usage Scenario**
Walk through a typical user interaction or scenario demonstrating the script's intended use.
${exampleUsage.length > 0 ? exampleUsage : '- (No example usage provided yet)'}

---
**10. Additional Notes & Best Practices**
Include any other important information, coding style preferences, or specific considerations for the developer.
${formattedNotes.length > 0 ? formattedNotes : '- Follow standard coding practices for the chosen script type and platform.'}
      `.trim();

      // Convert raw Markdown to HTML for display, ensuring proper list rendering
      const formattedOutput = rawPrompt
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-400">$1</strong>') // Bold titles
        .replace(/---/g, '<hr class="border-gray-600 my-4" />') // Horizontal rules
        .replace(/^- (.*?)$/gm, '<li class="ml-4 list-disc list-inside">$1</li>') // Markdown lists to HTML list items
        .replace(/(\r\n|\r|\n){2,}/g, '<br /><br />') // Multiple newlines to double <br>
        .replace(/(\r\n|\r|\n)/g, '<br />'); // Single newlines to single <br>

      // The previous list item replacements were:
      // .replace(/\n\*   (.*?)/g, '<li class="ml-4 list-disc list-inside">$1</li>') // This was for Markdown `*` lists
      // .replace(/\n- (.*?)/g, '<li class="ml-4 list-disc list-inside">$1</li>') // This was for Markdown `-` lists
      // By using a consistent `- ` in the rawPrompt and `^- (.*?)$/gm` regex, we simplify the HTML conversion for lists.


      setGeneratedPrompt({
        raw: rawPrompt,
        formatted: formattedOutput,
      });
      setIsLoading(false);
    }, 500); // Simulate network delay
  }, [scriptDetails]);

  const resetForm = useCallback(() => {
    setScriptDetails(initialScriptDetails);
    setGeneratedPrompt(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <InputForm
          scriptDetails={scriptDetails}
          onInputChange={handleInputChange}
          onCheckboxChange={handleCheckboxChange}
          onGeneratePrompt={generatePrompt}
          onResetForm={resetForm}
          isLoading={isLoading}
        />
        {generatedPrompt && <PromptOutput promptContent={generatedPrompt} />}
      </main>
    </div>
  );
}

export default App;
