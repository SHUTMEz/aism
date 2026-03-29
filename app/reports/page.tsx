"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Skull,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Receipt,
  Calendar as CalendarIcon,
  BarChart3,
  ArrowLeft,
  CalendarDays,
  Target,
  Trophy,
  History,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  Trash2
} from "lucide-react";
import Link from "next/link";
import { verifyPassword, getIncomes, deleteIncome } from "../actions";

interface Income {
  id: number;
  amount: number;
  note: string;
  timestamp: number;
}

export default function ReportsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    const session = sessionStorage.getItem("is_auth");
    if (session === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
        loadIncomes();
    } else {
        setIsLoading(false);
    }
  }, [isAuthenticated]);

  const loadIncomes = async () => {
    setIsLoading(true);
    const data = await getIncomes();
    setIncomes(data);
    setIsLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setIsLoggingIn(true);
    setLoginError("");

    try {
      const isValid = await verifyPassword(password);
      if (isValid) {
        setIsAuthenticated(true);
        sessionStorage.setItem("is_auth", "true");
      } else {
        setLoginError("รหัสผ่านไม่ถูกต้อง");
      }
    } catch (err) {
      setLoginError("เกิดข้อผิดพลาด");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleDeleteIncome = async (id: number) => {
      const res = await deleteIncome(id);
      if (res.success) {
          setIncomes(prev => prev.filter(i => i.id !== id));
      }
  };

  const reports = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const yearStart = new Date(now.getFullYear(), 0, 1).getTime();

    return {
      today: incomes.filter(inc => inc.timestamp >= todayStart).reduce((acc, curr) => acc + curr.amount, 0),
      month: incomes.filter(inc => inc.timestamp >= monthStart).reduce((acc, curr) => acc + curr.amount, 0),
      year: incomes.filter(inc => inc.timestamp >= yearStart).reduce((acc, curr) => acc + curr.amount, 0),
    };
  }, [incomes]);

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#FDFDFF] flex flex-col items-center justify-center p-4 sm:p-6 antialiased text-slate-900">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl sm:rounded-[40px] shadow-2xl border border-slate-100 p-6 sm:p-10 space-y-6 sm:space-y-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-slate-900 text-white mb-2">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">เข้าดูรายงาน</h1>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest leading-relaxed">ยืนยันตัวตนเพื่อดูข้อมูลวิเคราะห์</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="relative group/input">
                <input
                  autoFocus
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ป้อนรหัสส่วนตัว"
                  className="w-full pl-6 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900/20 transition-all font-mono font-bold text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-300 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {loginError && <p className="text-xs font-bold text-rose-500">{loginError}</p>}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-5 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {isLoggingIn ? <Loader2 className="w-5 h-5 animate-spin" /> : "ดูรายงาน"}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFDFF] p-4 sm:p-6 lg:p-12 antialiased text-slate-900">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10">

        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tighter text-slate-900 flex items-center gap-3 sm:gap-4">
              <div className="p-2 sm:p-3 bg-slate-900 text-white rounded-2xl sm:rounded-[24px] shadow-xl">
                <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              รายงานการเงิน
            </h1>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">มุมมองรายได้ที่ครอบคลุม</p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl text-sm font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            กลับหน้าบันทึก
          </Link>
        </header>

        {isLoading ? (
            <div className="py-32 flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-slate-300" />
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">กำลังโหลดข้อมูล...</p>
            </div>
        ) : (
            <>
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-slate-900 rounded-3xl sm:rounded-[40px] p-5 sm:p-8 text-white space-y-2 sm:space-y-3 shadow-2xl shadow-slate-200 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-linear-to-br from-emerald-500/30 to-transparent pointer-events-none" />
                    <div className="flex items-center justify-between relative z-10">
                      <CalendarIcon className="w-5 h-5 text-emerald-400" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">วันนี้</p>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tighter relative z-10">฿{reports.today.toLocaleString()}</h3>
                    <p className="text-[10px] font-bold text-emerald-400/80 uppercase tracking-wider relative z-10">ยอดรายได้รายวัน</p>
                  </div>

                  <div className="bg-white rounded-3xl sm:rounded-[40px] p-5 sm:p-8 border border-slate-100 space-y-2 sm:space-y-3 shadow-xl shadow-slate-200/50 group hover:border-emerald-200 transition-all">
                    <div className="flex items-center justify-between">
                      <CalendarDays className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">เดือนนี้</p>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tighter text-slate-900">฿{reports.month.toLocaleString()}</h3>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">ผลงานประจำเดือนมีนาคม</p>
                  </div>

                  <div className="bg-white rounded-3xl sm:rounded-[40px] p-5 sm:p-8 border border-slate-100 space-y-2 sm:space-y-3 shadow-xl shadow-slate-200/50 group hover:border-emerald-200 transition-all">
                    <div className="flex items-center justify-between">
                      <Trophy className="w-5 h-5 text-slate-300 group-hover:text-amber-500 transition-colors" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ปีนี้</p>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black tracking-tighter text-slate-900">฿{reports.year.toLocaleString()}</h3>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">ความคืบหน้าประจำปี 2026</p>
                  </div>
                </section>

                <section className="bg-white rounded-3xl sm:rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden">
                  <div className="p-4 sm:p-8 border-b border-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-slate-50/30">
                    <div className="flex items-center gap-3">
                      <History className="w-5 h-5 text-slate-900" />
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">ประวัติรายรับทั้งหมด</h2>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{incomes.length} รายการทั้งหมด</span>
                  </div>

                  <div className="divide-y divide-slate-50">
                    {incomes.map((inc) => (
                      <div key={inc.id} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 hover:bg-slate-50/50 transition-all gap-3">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors shrink-0">
                            <Receipt className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-slate-800">{inc.note}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              {new Date(inc.timestamp).toLocaleString("th-TH", {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 sm:gap-6 self-end sm:self-center">
                          <span className="text-lg font-black text-emerald-600">฿{inc.amount.toLocaleString()}</span>
                          <button
                            onClick={() => handleDeleteIncome(inc.id)}
                            className="p-2 text-slate-200 hover:text-rose-500 transition-colors"
                            title="ลบ"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {incomes.length === 0 && (
                      <div className="py-24 text-center space-y-4">
                        <BarChart3 className="w-12 h-12 text-slate-100 mx-auto" />
                        <p className="text-sm font-black text-slate-300 uppercase tracking-widest">ไม่พบประวัติการทำรายการ</p>
                      </div>
                    )}
                  </div>
                </section>
            </>
        )}
      </div>
    </main>
  );
}
