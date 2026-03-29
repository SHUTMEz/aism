"use client";

import React from "react";
import { X, AlertTriangle, Loader2, Trash2 } from "lucide-react";

interface DeleteConfirmModalProps {
  title: string;
  description: string;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
  confirmText?: string;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ 
  title, 
  description, 
  isDeleting, 
  onClose, 
  onConfirm,
  confirmText = "ยืนยันการลบ"
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[calc(100%-2rem)] sm:max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between">
          <div className="p-3 bg-rose-50 text-rose-500 rounded-2xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-500 text-sm font-bold leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 px-6 py-4 rounded-2xl text-sm font-black text-slate-500 hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
          >
            ยกเลิก
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex-1 px-6 py-4 bg-rose-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-rose-100 hover:bg-rose-700 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {confirmText}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
