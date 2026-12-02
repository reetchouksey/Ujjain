import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  href?: string;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  href,
  external,
  className = "",
  disabled,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-bold tracking-tight rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer group active:scale-[0.98] select-none";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs min-h-[44px] gap-1.5",
    md: "px-6 py-2.5 text-sm sm:text-base min-h-[48px] gap-2",
    lg: "px-8 py-3.5 text-base sm:text-lg min-h-[54px] gap-2.5",
  }[size];

  const variantClasses = {
    primary:
      "bg-[#FF9933] hover:bg-[#E68A2E] text-[#2B2B2B] shadow-soft hover:shadow-elevated hover:-translate-y-0.5 border border-[#D4A017]/40 focus:ring-[#FF9933]",
    secondary:
      "bg-[#7A1F1F] hover:bg-[#5A1212] text-white shadow-soft hover:shadow-elevated hover:-translate-y-0.5 border border-[#D4A017] focus:ring-[#7A1F1F]",
    outline:
      "bg-white/90 hover:bg-[#FFF4DD] text-[#7A1F1F] border-2 border-[#D4A017] shadow-xs hover:border-[#FF9933] hover:-translate-y-0.5 focus:ring-[#FF9933]",
    gold:
      "bg-[#D4A017] hover:bg-[#B8860B] text-[#2B2B2B] font-black shadow-soft hover:shadow-elevated hover:-translate-y-0.5 border border-white/40 focus:ring-[#D4A017]",
    ghost:
      "bg-transparent hover:bg-[#FFF4DD]/80 text-[#7A1F1F] hover:text-[#5A1212] focus:ring-[#FF9933]",
  }[variant];

  const combinedClasses = `${baseClasses} ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {icon && <span className="shrink-0 transition-transform group-hover:scale-110">{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...props}>
      {icon && <span className="shrink-0 transition-transform group-hover:scale-110">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};
