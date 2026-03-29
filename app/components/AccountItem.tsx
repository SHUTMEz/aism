"use client";

import React, { useState } from "react";
import { Check, Mail, Key, Copy, Trash2, Pencil } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { Account } from "../types";

interface AccountItemProps {
  account: Account;
  onEdit: (account: Account) => void;
  onDelete: (account: Account) => void;
}

export const AccountItem: React.FC<AccountItemProps> = ({ account, onEdit, onDelete }) => {
  const [copiedType, setCopiedType] = useState<"email" | "pass" | "all" | null>(null);

  const handleCopy = (text: string, type: "email" | "pass" | "all") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const getEmail = () => account.data.split(":")[0]?.trim() || account.data;
  const getPass = () => account.data.split(":")[1]?.trim() || "";

  return (
    <div className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 hover:bg-slate-50/50 transition-all duration-300 gap-3 sm:gap-4">
      <div className="flex items-center gap-5">
        <div className="space-y-1">
          <StatusBadge status={account.status} />
          <div className="flex items-center gap-2 overflow-hidden min-w-0">
            <h3 className="text-sm sm:text-md font-bold text-slate-800 font-mono tracking-tight group-hover:text-indigo-600 transition-colors truncate max-w-[200px] sm:max-w-xs md:max-w-sm xl:max-w-xl">
              {account.data}
            </h3>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 rounded-md text-[10px] font-black text-slate-500 uppercase">
              Used: {account.used}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 self-end sm:self-center flex-wrap justify-end">
        <div className="flex items-center gap-1 bg-slate-50/50 p-1 rounded-xl border border-slate-100">
          <button
            onClick={() => handleCopy(getEmail(), "email")}
            className={`p-2 rounded-lg transition-all ${copiedType === "email"
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100"
              : "text-slate-400 hover:text-slate-900 hover:bg-white"}`}
            title="คัดลอกอีเมล"
          >
            {copiedType === "email" ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => handleCopy(getPass(), "pass")}
            className={`p-2 rounded-lg transition-all ${copiedType === "pass"
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100"
              : "text-slate-400 hover:text-slate-900 hover:bg-white"}`}
            title="คัดลอกรหัสผ่าน"
          >
            {copiedType === "pass" ? <Check className="w-3.5 h-3.5" /> : <Key className="w-3.5 h-3.5" />}
          </button>
          <div className="w-px h-4 bg-slate-200 mx-1" />
          <button
            onClick={() => handleCopy(account.data, "all")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-black transition-all ${copiedType === "all"
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100"
              : "text-slate-600 hover:text-violet-600 hover:bg-white"
              }`}
          >
            {copiedType === "all" ? (
              <>
                <Check className="w-3 h-3" />
                <span>คัดลอกแล้ว</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>ทั้งหมด</span>
              </>
            )}
          </button>
        </div>

        <div className="h-8 w-px bg-slate-100 mx-1 hidden sm:block" />

        <div className="flex items-center gap-1">
          <button
            onClick={() => onDelete(account)}
            className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
            title="ลบ"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(account)}
            className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
            title="แก้ไขบัญชี"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
