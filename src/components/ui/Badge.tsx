import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'saffron' | 'gold' | 'maroon' | 'shipra' | 'neutral' | 'reported';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'saffron',
  className = "",
  icon,
}) => {
  const baseClasses =
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide transition-all shadow-xs";

  const variantClasses = {
    saffron: "bg-[#FFF4DD] text-[#7A1F1F] border border-[#FF9933]/50",
    gold: "bg-[#FFF9EE] text-[#7A1F1F] border border-[#D4A017]",
    maroon: "bg-[#7A1F1F] text-white border border-[#D4A017]",
    shipra: "bg-[#EAF3F6] text-[#1F6F8B] border border-[#1F6F8B]/40",
    neutral: "bg-white text-[#2B2B2B] border border-slate-200",
    reported: "bg-[#FFF4DD] text-[#7A1F1F] border border-[#FF9933] font-semibold",
  }[variant];

  return (
    <span className={`${baseClasses} ${variantClasses} ${className}`}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
