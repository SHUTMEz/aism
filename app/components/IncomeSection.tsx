"use client";

import React, { useState } from "react";
import { TrendingUp, BarChart3, DollarSign, PlusCircle, Receipt } from "lucide-react";
import Link from "next/link";
import { Card } from "./ui/Card";
import { IncomeItem } from "./IncomeItem";
import { Income, DashboardStats } from "../types";
import { addIncome } from "../actions";

interface IncomeSectionProps {
  incomes: Income[];
  stats: DashboardStats;
  onIncomeAdded: () => void;
  onIncomeDeleted: (id: number) => void;
}

export const IncomeSection: React.FC<IncomeSectionProps> = ({ 
  incomes, 
  stats, 
  onIncomeAdded, 
  onIncomeDeleted 
}) => {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    const res = await addIncome(numAmount, note || "ไม่มีโน้ต");
    if (res.success) {
      setAmount("");
      setNote("");
      onIncomeAdded();
    }
  };

  const todayActivity = incomes.filter(inc => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return inc.timestamp >= startOfToday;
  });

  return (
    <section className="space-y-6">
      <Card hasAccent accentColor="bg-emerald-50">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
              รายรับ
            </h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-12">รายได้ประจำวันนี้</p>
          </div>
          <Link
            href="/reports"
            className="p-3 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-2xl transition-all group"
            title="ดูรายงานทั้งหมด"
          >
            <BarChart3 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Link>
        </header>

        <div className="mt-8 bg-slate-900 rounded-2xl sm:rounded-[32px] p-5 sm:p-6 text-white space-y-1 shadow-xl shadow-slate-200 relative overflow-hidden group">
          <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 to-transparent pointer-events-none" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">รายรับวันนี้</p>
          <h3 className="text-3xl sm:text-4xl font-black tracking-tighter truncate relative z-10">฿{stats.today.toLocaleString()}</h3>
        </div>

        <form onSubmit={handleAddSubmit} className="mt-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">จำนวนเงิน (฿)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all font-bold text-slate-800"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">แหล่งที่มา / โน้ต</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="เช่น ยอดขาย, คืนเงิน"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all font-bold text-xs text-slate-800"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={!amount || parseFloat(amount) <= 0}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            เพิ่มรายรับ
          </button>
        </form>

        <div className="mt-8 space-y-4 pt-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">กิจกรรมวันนี้</p>
          <div className="space-y-3 max-h-[300px] overflow-y-auto scrollbar-hide pr-1">
            {todayActivity.map((inc) => (
              <IncomeItem 
                key={inc.id} 
                income={inc} 
                onDelete={onIncomeDeleted} 
              />
            ))}
            {todayActivity.length === 0 && (
              <div className="py-12 text-center space-y-3">
                <Receipt className="w-8 h-8 text-slate-200 mx-auto" />
                <p className="text-[10px] font-black text-slate-300 uppercase leading-relaxed">
                  ยังไม่มีการบันทึกรายรับ<br />สำหรับวันนี้
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
};
