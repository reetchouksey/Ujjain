import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
  size = 'default',
}) => {
  const sizeClasses = {
    narrow: "max-w-5xl",
    default: "w-full max-w-[1760px]",
    wide: "w-full max-w-[1920px]",
    full: "w-full max-w-none",
  }[size];

  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 2xl:px-20 ${sizeClasses} ${className}`}
    >
      {children}
    </div>
  );
};
