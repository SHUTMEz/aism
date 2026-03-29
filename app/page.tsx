"use client";

import { useState, useMemo, useEffect } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { IncomeSection } from "./components/IncomeSection";
import { AccountSection } from "./components/AccountSection";
import { EditAccountModal } from "./components/modals/EditAccountModal";
import { BulkAddModal } from "./components/modals/BulkAddModal";
import { DeleteConfirmModal } from "./components/modals/DeleteConfirmModal";
import { Account, Income, DashboardStats } from "./types";
import { getAccounts, getIncomes, deleteAccount, deleteIncome, deleteAllData } from "./actions";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);

  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [deletingAccount, setDeletingAccount] = useState<Account | null>(null);
  const [isDeletingAll, setIsDeletingAll] = useState(false);
  const [isAddingBulk, setIsAddingBulk] = useState(false);
  
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem("is_auth");
    if (session === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = async () => {
    const [accountsRes, incomesRes] = await Promise.all([
      getAccounts(),
      getIncomes()
    ]);
    setAccounts(accountsRes);
    setIncomes(incomesRes);
  };

  const stats = useMemo<DashboardStats>(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const thisYear = new Date(now.getFullYear(), 0, 1).getTime();

    return {
      today: incomes.filter(inc => inc.timestamp >= today).reduce((acc, curr) => acc + curr.amount, 0),
      month: incomes.filter(inc => inc.timestamp >= thisMonth).reduce((acc, curr) => acc + curr.amount, 0),
      year: incomes.filter(inc => inc.timestamp >= thisYear).reduce((acc, curr) => acc + curr.amount, 0),
    };
  }, [incomes]);

  const handleDeleteAccount = async () => {
    if (!deletingAccount) return;
    setIsDeleting(true);
    const res = await deleteAccount(deletingAccount.id);
    if (res.success) {
      setAccounts(prev => prev.filter(a => a.id !== deletingAccount.id));
      setDeletingAccount(null);
    }
    setIsDeleting(false);
  };

  const handleDeleteAll = async () => {
    setIsDeleting(true);
    const res = await deleteAllData();
    if (res.success) {
      setAccounts([]);
      setIncomes([]);
      setIsDeletingAll(false);
    }
    setIsDeleting(false);
  };

  const handleDeleteIncome = async (id: number) => {
    const res = await deleteIncome(id);
    if (res.success) {
      setIncomes(prev => prev.filter(i => i.id !== id));
    }
  };

  if (!isAuthenticated) {
    return <LoginScreen onSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <main className="min-h-screen bg-[#FDFDFF] p-4 sm:p-6 lg:p-12 antialiased text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 animate-in fade-in duration-700">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[400px_1fr] gap-6 lg:gap-8">
        <IncomeSection 
          incomes={incomes} 
          stats={stats} 
          onIncomeAdded={loadData} 
          onIncomeDeleted={handleDeleteIncome} 
        />

        <AccountSection 
          accounts={accounts} 
          onAddBulk={() => setIsAddingBulk(true)} 
          onDeleteAll={() => setIsDeletingAll(true)} 
          onEditAccount={setEditingAccount} 
          onDeleteAccount={setDeletingAccount} 
        />
      </div>

      {editingAccount && (
        <EditAccountModal 
          account={editingAccount} 
          onClose={() => setEditingAccount(null)} 
          onSuccess={loadData} 
        />
      )}

      {isAddingBulk && (
        <BulkAddModal 
          onClose={() => setIsAddingBulk(false)} 
          onSuccess={loadData} 
        />
      )}

      {deletingAccount && (
        <DeleteConfirmModal 
          title="ยืนยันการลบ?" 
          description="การดำเนินการนี้ไม่สามารถย้อนกลับได้ ข้อมูลบัญชีจะถูกลบถาวร" 
          isDeleting={isDeleting} 
          onClose={() => setDeletingAccount(null)} 
          onConfirm={handleDeleteAccount} 
        />
      )}

      {isDeletingAll && (
        <DeleteConfirmModal 
          title="ลบข้อมูลทั้งหมด?" 
          description="คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลบัญชีและรายรับทั้งหมด? การดำเนินการนี้ไม่สามารถย้อนกลับได้" 
          isDeleting={isDeleting} 
          onClose={() => setIsDeletingAll(false)} 
          onConfirm={handleDeleteAll} 
          confirmText="ยืนยันล้างข้อมูล" 
        />
      )}
    </main>
  );
}
