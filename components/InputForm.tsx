
import React from 'react';
import { ScriptDetails, ScriptType, Platform, TriggerType } from '../types';
import { Button } from './Button';
import { InputGroup } from './InputGroup';

interface InputFormProps {
  scriptDetails: ScriptDetails;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onCheckboxChange: (name: keyof ScriptDetails, value: string, isChecked: boolean) => void;
  onGeneratePrompt: () => void;
  onResetForm: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
  scriptDetails,
  onInputChange,
  onCheckboxChange,
  onGeneratePrompt,
  onResetForm,
  isLoading,
}) => {
  const isTriggerDetailsRequired = scriptDetails.triggerType.some(type => type !== TriggerType.AUTO);

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-3xl">
      <h2 className="text-2xl font-bold text-gray-100 mb-6">Script Details</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <InputGroup label="Script Name" htmlFor="scriptName">
            <input
              type="text"
              id="scriptName"
              name="scriptName"
              value={scriptDetails.scriptName}
              onChange={onInputChange}
              placeholder="e.g., AntiAFK, CarSpawner, AimBot"
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </InputGroup>

          <InputGroup label="Script Type" htmlFor="scriptType">
            <select
              id="scriptType"
              name="scriptType"
              value={scriptDetails.scriptType}
              onChange={onInputChange}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={ScriptType.LUA}>.lua (Moonloader/Monetloader)</option>
              <option value={ScriptType.CLEO}>.cleo (CLEO scripts)</option>
              <option value={ScriptType.ASI}>.asi (ASI plugins)</option>
            </select>
          </InputGroup>
        </div>

        <InputGroup label="Target Platform" htmlFor="platform" description="Choose one or more target platforms.">
          <div className="flex flex-wrap gap-4 mt-2">
            {[Platform.PC_MOONLOADER, Platform.MOBILE_MONETLOADER].map((platformOption) => (
              <label key={platformOption} className="inline-flex items-center text-gray-200">
                <input
                  type="checkbox"
                  name="platform"
                  value={platformOption}
                  checked={scriptDetails.platform.includes(platformOption)}
                  onChange={(e) => onCheckboxChange('platform', e.target.value, e.target.checked)}
                  className="form-checkbox h-5 w-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                <span className="ml-2">
                  {platformOption === Platform.PC_MOONLOADER ? 'PC (Moonloader)' : 'Mobile (Monetloader)'}
                </span>
              </label>
            ))}
          </div>
        </InputGroup>

        <InputGroup label="Purpose/Goal" htmlFor="purpose" description="Clearly describe what the script aims to achieve.">
          <textarea
            id="purpose"
            name="purpose"
            value={scriptDetails.purpose}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., To automatically avoid AFK kickers on SAMP servers, provide a simple in-game car spawner with custom modifications, etc."
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </InputGroup>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <InputGroup label="Trigger Mechanism" htmlFor="triggerType" description="How will the script be activated? Select one or more.">
            <div className="flex flex-wrap gap-4 mt-2">
              {[
                TriggerType.COMMAND,
                TriggerType.KEY_PRESS,
                TriggerType.EVENT,
                TriggerType.AUTO,
                TriggerType.OTHER,
              ].map((triggerOption) => (
                <label key={triggerOption} className="inline-flex items-center text-gray-200">
                  <input
                    type="checkbox"
                    name="triggerType"
                    value={triggerOption}
                    checked={scriptDetails.triggerType.includes(triggerOption)}
                    onChange={(e) => onCheckboxChange('triggerType', e.target.value, e.target.checked)}
                    className="form-checkbox h-5 w-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2">
                    {triggerOption.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </span>
                </label>
              ))}
            </div>
          </InputGroup>

          <InputGroup label="Trigger Details" htmlFor="triggerDetails" description="Specify the command, key, or event.">
            <input
              type="text"
              id="triggerDetails"
              name="triggerDetails"
              value={scriptDetails.triggerDetails}
              onChange={onInputChange}
              placeholder="e.g., /antiafk, F8, OnPlayerSpawn"
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
              required={isTriggerDetailsRequired}
            />
          </InputGroup>
        </div>

        <InputGroup label="Key Features/Functionality" htmlFor="features" description="List all functionalities. Use bullet points or comma-separated.">
          <textarea
            id="features"
            name="features"
            value={scriptDetails.features}
            onChange={onInputChange}
            rows={5}
            placeholder="e.g., - Automatically moves player camera every X seconds&#10;- Prints message to chat when AFK prevention is active&#10;- Spawns specific vehicle IDs at player location&#10;- Provides UI for vehicle customization (colors, components)"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </InputGroup>

        <InputGroup label="Dependencies" htmlFor="dependencies" description="Any external libraries, plugins, or other scripts required. Auto-suggested dependencies will be added.">
          <textarea
            id="dependencies"
            name="dependencies"
            value={scriptDetails.dependencies}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., SAMPFUNCS, CLEO 4, mimgui, JSON library"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="Configuration Options" htmlFor="configuration" description="List any settings users should be able to change (e.g., hotkeys, intervals, default values).">
          <textarea
            id="configuration"
            name="configuration"
            value={scriptDetails.configuration}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., - AFK interval (seconds)&#10;- Hotkey for toggling script&#10;- Default vehicle color"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="UI Elements" htmlFor="uiElements" description="Describe any in-game UI the script should use (textdraws, dialogs, custom windows).">
          <textarea
            id="uiElements"
            name="uiElements"
            value={scriptDetails.uiElements}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., - On-screen textdraw showing script status (active/inactive)&#10;- Custom IMGUI window for script settings"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="Error Handling & Robustness" htmlFor="errorHandling" description="How should the script handle errors or unexpected game states?">
          <textarea
            id="errorHandling"
            name="errorHandling"
            value={scriptDetails.errorHandling}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., - Check if player is in a vehicle before attempting to modify it&#10;- Gracefully handle invalid user input for commands"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="Performance & Optimizations" htmlFor="optimizations" description="Any specific requirements for performance or optimization.">
          <textarea
            id="optimizations"
            name="optimizations"
            value={scriptDetails.optimizations}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., - Script should have minimal impact on FPS&#10;- Avoid unnecessary loops or frequent network calls"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="Example Usage Scenario" htmlFor="exampleUsage" description="Describe a typical user interaction or scenario.">
          <textarea
            id="exampleUsage"
            name="exampleUsage"
            value={scriptDetails.exampleUsage}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., User types /car 560 blue, a blue Infernus spawns. User then types /carmod to open a customization menu."
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <InputGroup label="Additional Notes/Requirements" htmlFor="notes" description="Any other important information for the developer.">
          <textarea
            id="notes"
            name="notes"
            value={scriptDetails.notes}
            onChange={onInputChange}
            rows={3}
            placeholder="e.g., - Code should be well-commented&#10;- Follow standard Moonloader/CLEO coding practices"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </InputGroup>

        <div className="sticky bottom-0 bg-gray-800 py-4 z-10 border-t border-gray-700 flex justify-end gap-4 mt-6">
          <Button type="button" onClick={onResetForm} variant="secondary" disabled={isLoading}>
            Reset Form
          </Button>
          <Button type="submit" onClick={onGeneratePrompt} disabled={isLoading}>
            {isLoading ? 'Generating...' : 'Generate Prompt'}
          </Button>
        </div>
      </form>
    </div>
  );
};
