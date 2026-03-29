"use client";

import React, { useState } from "react";
import { Lock, Eye, EyeOff, Skull, Loader2, ChevronRight, ShieldCheck } from "lucide-react";
import { verifyPassword } from "../actions";

interface LoginScreenProps {
  onSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setIsLoggingIn(true);
    setLoginError("");

    try {
      const isValid = await verifyPassword(password);
      if (isValid) {
        onSuccess();
        sessionStorage.setItem("is_auth", "true");
      } else {
        setLoginError("รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง");
      }
    } catch (err) {
      setLoginError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFDFF] flex flex-col items-center justify-center p-4 sm:p-6 antialiased text-slate-900 selection:bg-indigo-100">
      <div className="w-full max-w-sm sm:max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white rounded-3xl sm:rounded-[40px] shadow-2xl shadow-indigo-100/50 border border-slate-100 p-6 sm:p-10 space-y-6 sm:space-y-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -translate-y-12 translate-x-12 blur-3xl group-hover:bg-indigo-100/50 transition-colors duration-700" />

          <div className="text-center space-y-3 relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-slate-900 text-white shadow-xl shadow-slate-200 mb-2">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">ลงชื่อเข้าใช้</h1>
            <p className="text-slate-400 text-xs sm:text-sm font-bold uppercase tracking-widest leading-relaxed">ระบบจัดการหลังบ้าน</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">รหัสผ่านลับ</label>
              <div className="relative group/input">
                <input
                  autoFocus
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ป้อนรหัสแดชบอร์ด"
                  className="w-full pl-6 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900/20 transition-all font-mono font-bold text-slate-800 placeholder:text-slate-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-300 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3 animate-in shake-in duration-300">
                <Skull className="w-4 h-4 text-rose-500 shrink-0" />
                <p className="text-xs font-bold text-rose-600 leading-none">{loginError}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn || !password.trim()}
              className="w-full py-5 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {isLoggingIn ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  เข้าสู่ระบบ
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          
        </div>
      </div>
    </main>
  );
};
