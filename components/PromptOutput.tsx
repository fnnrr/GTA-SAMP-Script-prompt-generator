
import React from 'react';
import { PromptContent } from '../types';
import { Button } from './Button';

interface PromptOutputProps {
  promptContent: PromptContent | null;
}

export const PromptOutput: React.FC<PromptOutputProps> = ({ promptContent }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (promptContent?.raw) {
      navigator.clipboard.writeText(promptContent.raw).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(err => {
        console.error('Failed to copy prompt:', err);
        alert('Failed to copy prompt. Please copy manually.');
      });
    }
  };

  if (!promptContent) {
    return null;
  }

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-3xl mb-8">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 flex justify-between items-center">
        Generated Script Prompt
        <Button onClick={handleCopy} variant="secondary" className="text-sm py-2 px-4">
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </Button>
      </h2>
      <div className="bg-gray-900 border border-gray-700 p-6 rounded-md overflow-x-auto text-gray-200 whitespace-pre-wrap font-mono text-sm leading-relaxed">
        {promptContent.formatted}
      </div>
    </div>
  );
};
