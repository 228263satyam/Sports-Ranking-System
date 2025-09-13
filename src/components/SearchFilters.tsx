import React from 'react';
import { FilterOptions, Sport } from '../types';
import { Search, Filter } from 'lucide-react';

interface SearchFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <Filter className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Search & Filter</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search players..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Sport Filter */}
        <select
          value={filters.sport}
          onChange={(e) => onFiltersChange({ ...filters, sport: e.target.value as Sport | 'all' })}
          className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
        >
          <option value="all">All Sports</option>
          <option value="cricket">🏏 Cricket</option>
          <option value="football">⚽ Football</option>
        </select>

        {/* Sort By */}
        <select
          value={filters.sortBy}
          onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value as FilterOptions['sortBy'] })}
          className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
        >
          <option value="ranking">Sort by Ranking</option>
          <option value="name">Sort by Name</option>
          <option value="sport">Sort by Sport</option>
        </select>
      </div>
    </div>
  );
}