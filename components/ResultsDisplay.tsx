
import React from 'react';
import type { SearchResult } from '../types';
import LinkIcon from './icons/LinkIcon';

interface ResultsDisplayProps {
  result: SearchResult | null;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  if (!result) return null;

  return (
    // Fix: Replaced `className` with `class` to resolve TS error.
    <div className="w-full max-w-4xl mt-8 space-y-8">
      {/* Main Response */}
      {/* Fix: Replaced `className` with `class` to resolve TS error. */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <h2 className="text-xl font-bold text-cyan-400 mb-4">AI Response</h2>
        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
          {result.text}
        </div>
      </div>

      {/* Sources */}
      {result.sources && result.sources.length > 0 && (
        // Fix: Replaced `className` with `class` to resolve TS error.
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
          {/* Fix: Replaced `className` with `class` to resolve TS error. */}
          <h2 className="text-xl font-bold text-cyan-400 mb-4">Sources</h2>
          {/* Fix: Replaced `className` with `class` to resolve TS error. */}
          <ul className="space-y-3">
            {result.sources.map((source, index) => (
              // Fix: Replaced `className` with `class` to resolve TS error.
              <li key={index} className="flex items-start">
                <a
                  href={source.web.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  // Fix: Replaced `className` with `class` to resolve TS error.
                  className="group flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition duration-200"
                >
                  {/* Fix: Replaced `className` with `class` to resolve TS error. */}
                  <LinkIcon className="h-5 w-5 text-gray-500 group-hover:text-cyan-400 flex-shrink-0 mt-1" />
                  <span className="underline-offset-4 group-hover:underline">
                    {source.web.title || source.web.uri}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
