
import React from 'react';
import SearchIcon from './icons/SearchIcon';

interface SearchBarProps {
  query: string;
  setQuery: (query: string) => void;
  onSearch: (event: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ query, setQuery, onSearch, isLoading }) => {
  return (
    // Fix: Replaced `className` with `class` to resolve TS error.
    <form onSubmit={onSearch} className="flex items-center gap-2 w-full max-w-2xl">
      <input
        type="text"
        value={query}
        // Fix: Added explicit type for the event object to allow access to e.target.value.
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
        placeholder="e.g., ASUS ROG STRIX Z690-E GAMING WIFI"
        // Fix: Replaced `className` with `class` to resolve TS error.
        className="flex-grow bg-gray-700 text-gray-200 placeholder-gray-400 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition duration-200"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !query.trim()}
        // Fix: Replaced `className` with `class` to resolve TS error.
        className="flex items-center justify-center bg-cyan-600 text-white font-bold py-3 px-5 rounded-lg hover:bg-cyan-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition duration-200"
      >
        <SearchIcon className="h-5 w-5" />
        {/* Fix: Replaced `className` with `class` to resolve TS error. */}
        <span className="ml-2 hidden sm:inline">Search</span>
      </button>
    </form>
  );
};

export default SearchBar;
