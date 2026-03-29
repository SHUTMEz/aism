import React from "react";
import { AccountStatus } from "../types";

interface StatusBadgeProps {
  status: AccountStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = "" }) => {
  const isAlive = status === "alive";
  
  const styles = isAlive 
    ? "bg-blue-50 text-blue-600 border-blue-100" 
    : "bg-rose-50 text-rose-600 border-rose-100";

  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-black uppercase border leading-none ${styles} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${isAlive ? "bg-current animate-pulse" : "bg-current"}`} />
      {isAlive ? "ปกติ" : "ตาย"}
    </div>
  );
};
