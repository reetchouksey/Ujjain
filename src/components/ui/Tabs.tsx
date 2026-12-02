import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = "",
}) => {
  return (
    <div className={`w-full overflow-x-auto pb-2 scrollbar-none ${className}`}>
      <div
        role="tablist"
        aria-label="Content Tabs"
        className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#FFF4DD]/80 border border-[#D4A017]/40 shadow-xs"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF9933] ${
                isActive
                  ? 'bg-[#7A1F1F] text-white shadow-soft scale-105'
                  : 'text-[#7A1F1F] hover:bg-white/70'
              }`}
            >
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
