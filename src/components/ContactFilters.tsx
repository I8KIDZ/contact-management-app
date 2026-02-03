import React from 'react';
import { ContactCategory } from '../types';

interface ContactFiltersProps {
  search: string;
  categoryFilter: ContactCategory | 'All';
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: ContactCategory | 'All') => void;
}

const categories: (ContactCategory | 'All')[] = [
  'All',
  'Work',
  'Personal',
  'Family',
];

export const ContactFilters: React.FC<ContactFiltersProps> = ({
  search,
  categoryFilter,
  onSearchChange,
  onCategoryChange,
}) => {
  return (
    <div className="filters">
      <div className="form-group">
        <label htmlFor="search">Search by name</label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Type a name..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="categoryFilter">Filter by category</label>
        <select
          id="categoryFilter"
          value={categoryFilter}
          onChange={(e) =>
            onCategoryChange(e.target.value as ContactCategory | 'All')
          }
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};


