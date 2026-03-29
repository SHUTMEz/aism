import React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { Income } from "../types";

interface IncomeItemProps {
  income: Income;
  onDelete: (id: number) => void;
}

export const IncomeItem: React.FC<IncomeItemProps> = ({ income, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-emerald-200 transition-colors">
      <div className="space-y-0.5">
        <p className="text-xs font-black text-slate-700 group-hover:text-emerald-700">{income.note}</p>
        <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
          <CalendarIcon className="w-2.5 h-2.5" />
          {new Date(income.timestamp).toLocaleTimeString("th-TH", { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-black text-emerald-600">+฿{income.amount.toLocaleString()}</p>
        <button
          onClick={() => onDelete(income.id)}
          className="text-[9px] font-black text-slate-300 hover:text-rose-500 uppercase tracking-tight"
        >
          ลบ
        </button>
      </div>
    </div>
  );
};
