import React from 'react';

export function Badge({ children, variant = 'blue', className = '', icon: Icon }) {
  const variants = {
    blue: "bg-blue-50 text-blue-700 border-blue-200/80",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    amber: "bg-amber-50 text-amber-800 border-amber-200/80",
    purple: "bg-purple-50 text-purple-700 border-purple-200/80",
    dark: "bg-slate-900 text-slate-100 border-slate-700",
    gold: "bg-amber-100 text-amber-900 border-amber-300 font-semibold"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
