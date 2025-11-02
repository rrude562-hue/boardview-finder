
import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ResultsDisplay from './components/ResultsDisplay';
import { findBoardViewFile } from './services/geminiService';
import type { SearchResult } from './types';

function App() {
  const [query, setQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const searchResult = await findBoardViewFile(query);
      setResult(searchResult);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Fix: Replaced `className` with `class` to resolve TS error.
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 md:p-8">
      {/* Fix: Replaced `className` with `class` to resolve TS error. */}
      <div className="w-full max-w-4xl text-center">
        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <header className="my-8">
            {/* Fix: Replaced `className` with `class` to resolve TS error. */}
            <div className="inline-block bg-gray-800 p-4 rounded-lg border border-cyan-500/30">
                {/* Fix: Replaced `className` with `class` to resolve TS error. */}
                <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
                    BoardView Finder
                </h1>
            </div>
          {/* Fix: Replaced `className` with `class` to resolve TS error. */}
          <p className="mt-4 text-lg text-gray-400">
            Find motherboard and circuit board schematics (.brd files) with the power of AI.
          </p>
        </header>

        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <main className="w-full flex flex-col items-center">
          <SearchBar 
            query={query} 
            setQuery={setQuery} 
            onSearch={handleSearch} 
            isLoading={isLoading} 
          />
          
          {error && (
            // Fix: Replaced `className` with `class` to resolve TS error.
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg w-full max-w-2xl">
              {/* Fix: Replaced `className` with `class` to resolve TS error. */}
              <p><span className="font-bold">Error:</span> {error}</p>
            </div>
          )}

          {isLoading && <LoadingSpinner />}
          
          <ResultsDisplay result={result} />
        </main>

        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <footer className="mt-16 text-gray-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
