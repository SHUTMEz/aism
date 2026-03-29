"use client";

import React, { useState } from "react";
import { X, Plus, Loader2 } from "lucide-react";
import { bulkAddAccounts } from "../../actions";

interface BulkAddModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const BulkAddModal: React.FC<BulkAddModalProps> = ({ onClose, onSuccess }) => {
  const [bulkInput, setBulkInput] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleBulkAdd = async () => {
    if (!bulkInput.trim()) return;
    setIsAdding(true);

    const lines = bulkInput.split("\n").filter(line => line.trim() !== "");
    const newDataItems = lines.map(line => {
      const originalLine = line.trim();
      const status: "alive" | "die" = originalLine.includes("Status: ACTIVE") ? "alive" : "die";
      const parts = originalLine.split("|");
      const dataPart = parts[0].trim();
      return { data: dataPart, status };
    });

    const res = await bulkAddAccounts(newDataItems);
    if (res.success) {
      onSuccess();
      onClose();
    }
    setIsAdding(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[calc(100%-2rem)] sm:max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-5 sm:p-8 space-y-5 sm:space-y-6 animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">เพิ่มบัญชีจำนวนมาก</h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">ใส่ข้อมูล 1 บรรทัดต่อ 1 บัญชี</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <textarea
              autoFocus
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder="user:pass | Status: ACTIVE"
              className="w-full h-64 px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900/20 transition-all font-mono text-sm font-bold text-slate-800 resize-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              disabled={isAdding}
              className="flex-1 px-6 py-4 rounded-2xl text-sm font-black text-slate-500 hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleBulkAdd}
              disabled={isAdding || !bulkInput.trim()}
              className="flex-1 px-6 py-4 bg-slate-900 text-white rounded-2xl text-sm font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isAdding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  เพิ่มข้อมูล {bulkInput.split("\n").filter(l => l.trim()).length} รายการ
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
