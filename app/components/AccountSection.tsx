"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Search, Plus, Trash2, ChevronLeft, ChevronRight, Activity as ActivityIcon, ShieldCheck } from "lucide-react";
import { AccountItem } from "./AccountItem";
import { Account, AccountStatus } from "../types";

interface AccountSectionProps {
  accounts: Account[];
  onAddBulk: () => void;
  onDeleteAll: () => void;
  onEditAccount: (account: Account) => void;
  onDeleteAccount: (account: Account) => void;
}

export const AccountSection: React.FC<AccountSectionProps> = ({
  accounts,
  onAddBulk,
  onDeleteAll,
  onEditAccount,
  onDeleteAccount
}) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AccountStatus | "all">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredData = useMemo(() => {
    return accounts.filter(item => {
      const matchesSearch = item.data.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "all" || item.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [accounts, search, filter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="bg-white p-2 grow rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
          <div className="flex flex-col gap-2">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
              <input
                type="text"
                placeholder="ค้นหาข้อมูลบัญชี..."
                className="w-full h-full pl-11 pr-4 py-4 bg-slate-50/50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500/10 focus:border-violet-500/30 transition-all text-sm font-bold"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-1 p-1 bg-slate-50/50 rounded-2xl border border-slate-100 items-center">
              <div className="flex items-center gap-1">
                {(["all", "alive", "die"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilter(s)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === s
                      ? "bg-white text-violet-600 shadow-sm border border-slate-100"
                      : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
                      }`}
                  >
                    {s === 'all' ? 'ทั้งหมด' : s === 'alive' ? 'ปกติ' : 'ตาย'}
                  </button>
                ))}
              </div>
              <div className="hidden sm:block w-px h-8 bg-slate-200 mx-2" />
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={onAddBulk}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  เพิ่มบัญชี
                </button>
                <button
                  onClick={onDeleteAll}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all active:scale-95"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  ลบทั้งหมด
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl sm:rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col">
        <div className="divide-y divide-slate-50 min-h-[400px] sm:min-h-[600px]">
          {paginatedData.map((item) => (
            <AccountItem 
              key={item.id} 
              account={item} 
              onEdit={onEditAccount} 
              onDelete={onDeleteAccount} 
            />
          ))}

          {filteredData.length === 0 && (
            <div className="py-24 text-center space-y-6">
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-violet-100 rounded-full blur-xl opacity-60 animate-pulse" />
                <Search className="relative w-12 h-12 text-slate-300 mx-auto" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">ไม่พบข้อมูลบัญชี</h3>
                <p className="text-slate-500">เราไม่พบข้อมูลใดๆ ที่ตรงกับคำค้นหาของคุณ</p>
              </div>
              <button
                onClick={() => { setSearch(""); setFilter("all"); }}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
              >
                ล้างการค้นหา
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="bg-white border-t border-slate-50 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              แสดง {paginatedData.length} รายการ
            </div>
            <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-2xl border border-slate-100">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2.5 rounded-xl transition-all hover:bg-white text-slate-400 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div className="flex items-center px-4 gap-2">
                <span className="text-sm font-black text-slate-900">{currentPage}</span>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">จาก {totalPages}</span>
              </div>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2.5 rounded-xl transition-all hover:bg-white text-slate-400 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        )}

        <div className="bg-slate-50/50 p-3 sm:p-4 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><ActivityIcon className="w-3 h-3" /> ระบบปกติ</span>
          </div>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 bg-indigo-400 rounded-full animate-ping" />
            ASIM v2.0.0
          </span>
        </div>
      </div>
    </section>
  );
};
