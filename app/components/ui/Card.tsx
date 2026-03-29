import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hasAccent?: boolean;
  accentColor?: string;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = "", 
  hasAccent = false,
  accentColor = "bg-indigo-50"
}) => {
  return (
    <div className={`bg-white rounded-3xl sm:rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 p-5 sm:p-8 relative overflow-hidden ${className}`}>
      {hasAccent && (
        <div className={`absolute top-0 right-0 w-24 h-24 ${accentColor} rounded-full translate-x-8 -translate-y-8 blur-2xl`} />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
