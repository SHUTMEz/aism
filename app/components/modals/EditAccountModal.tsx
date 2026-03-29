"use client";

import React, { useState, useEffect } from "react";
import { X, Minus, Plus, ShieldCheck, Skull, Loader2, Save } from "lucide-react";
import { Account, AccountStatus } from "../../types";
import { updateAccount } from "../../actions";

interface EditAccountModalProps {
  account: Account;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditAccountModal: React.FC<EditAccountModalProps> = ({ account, onClose, onSuccess }) => {
  const [editValue, setEditValue] = useState(account.data);
  const [editStatus, setEditStatus] = useState<AccountStatus>(account.status);
  const [editUsed, setEditUsed] = useState(account.used);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!editValue.trim()) return;
    setIsSaving(true);

    const res = await updateAccount(account.id, editValue, editStatus, editUsed);
    if (res.success) {
      onSuccess();
      onClose();
    }
    setIsSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[calc(100%-2rem)] sm:max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-5 sm:p-8 space-y-5 sm:space-y-6 animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">แก้ไขบัญชี</h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">รหัส: {account.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ข้อมูลบัญชี</label>
            <input
              autoFocus
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              placeholder="user:pass"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/30 transition-all font-mono font-bold text-slate-800"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">จำนวนที่ใช้ไป (Used)</label>
            <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
              <button
                onClick={() => setEditUsed(Math.max(0, editUsed - 1))}
                className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 hover:text-rose-500 hover:border-rose-100 transition-all active:scale-90"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="grow text-center">
                <span className="text-2xl font-black text-slate-900 tabular-nums">{editUsed}</span>
              </div>
              <button
                onClick={() => setEditUsed(editUsed + 1)}
                className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 hover:text-emerald-500 hover:border-emerald-100 transition-all active:scale-90"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">สถานะบัญชี</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setEditStatus("alive")}
                className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 transition-all font-bold text-sm ${editStatus === "alive"
                    ? "bg-blue-50 border-blue-500 text-blue-600 shadow-lg shadow-blue-100"
                    : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                  }`}
              >
                <ShieldCheck className={`w-4 h-4 ${editStatus === "alive" ? "scale-110" : ""}`} />
                ปกติ
              </button>
              <button
                onClick={() => setEditStatus("die")}
                className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 transition-all font-bold text-sm ${editStatus === "die"
                    ? "bg-rose-50 border-rose-500 text-rose-600 shadow-lg shadow-rose-100"
                    : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50"
                  }`}
              >
                <Skull className={`w-4 h-4 ${editStatus === "die" ? "scale-110" : ""}`} />
                ตาย
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={onClose}
              disabled={isSaving}
              className="flex-1 px-6 py-4 rounded-2xl text-sm font-black text-slate-500 hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving || !editValue.trim()}
              className="flex-1 px-6 py-4 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  บันทึก
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
