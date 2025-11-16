import React, { useState } from 'react';
import type { Category } from '../types';
import { ChevronDownIcon } from './icons';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/10 hover:border-slate-600/70">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex justify-between items-center p-5 text-left"
        aria-expanded={isExpanded}
        aria-controls={`category-content-${category.id}`}
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">{category.icon}</span>
          <h2 className="text-lg font-semibold text-slate-100">{category.title}</h2>
        </div>
        <ChevronDownIcon
          className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        id={`category-content-${category.id}`}
        className={`grid transition-all duration-500 ease-in-out ${
          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-700/50 p-5 pt-4">
            <ul className="space-y-3">
              {category.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">&#8227;</span>
                  <span className="text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};