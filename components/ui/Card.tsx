import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <div 
      className={cn(
        "bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardProps) => (
  <div className={cn("p-6 border-b border-stone-100", className)}>
    {children}
  </div>
);

export const CardContent = ({ children, className }: CardProps) => (
  <div className={cn("p-6", className)}>
    {children}
  </div>
);

export const CardTitle = ({ children, className }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn("text-lg font-semibold text-stone-900", className)}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-stone-500 mt-1", className)}>
    {children}
  </p>
);
