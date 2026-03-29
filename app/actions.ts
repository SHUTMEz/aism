"use server";

import { db } from "./db";
import { accounts, incomes, settings } from "./db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { Account, Income, ApiResponse, AccountStatus } from "./types";

export async function verifyPassword(password: string): Promise<boolean> {
  try {
    let pwdSetting = await db.select().from(settings).where(eq(settings.key, "admin_password")).limit(1);

    let secret: string;
    if (pwdSetting.length === 0) {
      secret = "secret";
      await db.insert(settings).values({ key: "admin_password", value: secret });
    } else {
      secret = pwdSetting[0].value;
    }

    return password === secret;
  } catch (error) {
    console.error("Error verifying password:", error);
    return password === process.env.ADMIN_PASSWORD;
  }
}

export async function getAccounts(): Promise<Account[]> {
  try {
    const rawAccounts = await db.select().from(accounts).orderBy(desc(accounts.id));
    return rawAccounts.map(acc => ({
      ...acc,
      status: acc.status as AccountStatus
    }));
  } catch (error) {
    console.error("Error fetching accounts:", error);
    return [];
  }
}

export async function addAccount(data: string, status: AccountStatus, used: number = 0): Promise<ApiResponse> {
  try {
    await db.insert(accounts).values({ data, status, used });
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error adding account:", error);
    return { success: false, error: "Failed to add account" };
  }
}

export async function updateAccount(id: number, data: string, status: AccountStatus, used: number): Promise<ApiResponse> {
  try {
    await db.update(accounts).set({ data, status, used }).where(eq(accounts.id, id));
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error updating account:", error);
    return { success: false, error: "Failed to update account" };
  }
}

export async function deleteAccount(id: number): Promise<ApiResponse> {
  try {
    await db.delete(accounts).where(eq(accounts.id, id));
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error deleting account:", error);
    return { success: false, error: "Failed to delete account" };
  }
}

export async function bulkAddAccounts(items: { data: string; status: AccountStatus }[]): Promise<ApiResponse> {
  try {
    if (items.length === 0) return { success: true };
    const itemsWithUsed = items.map(item => ({ ...item, used: 0 }));
    await db.insert(accounts).values(itemsWithUsed);
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error bulk adding accounts:", error);
    return { success: false, error: "Failed to bulk add accounts" };
  }
}

export async function getIncomes(): Promise<Income[]> {
  try {
    const rawIncomes = await db.select().from(incomes).orderBy(desc(incomes.id));
    return rawIncomes.map(inc => ({
      ...inc,
      amount: parseFloat(inc.amount),
      timestamp: inc.timestamp.getTime()
    }));
  } catch (error) {
    console.error("Error fetching incomes:", error);
    return [];
  }
}

export async function addIncome(amount: number, note: string): Promise<ApiResponse> {
  try {
    await db.insert(incomes).values({
      amount: amount.toString(),
      note
    });
    revalidatePath("/");
    revalidatePath("/reports");
    return { success: true };
  } catch (error) {
    console.error("Error adding income:", error);
    return { success: false, error: "Failed to add income" };
  }
}

export async function deleteIncome(id: number): Promise<ApiResponse> {
  try {
    await db.delete(incomes).where(eq(incomes.id, id));
    revalidatePath("/");
    revalidatePath("/reports");
    return { success: true };
  } catch (error) {
    console.error("Error deleting income:", error);
    return { success: false, error: "Failed to delete income" };
  }
}

export async function deleteAllData(): Promise<ApiResponse> {
  try {
    await Promise.all([
      db.delete(accounts),
      db.delete(incomes)
    ]);
    revalidatePath("/");
    revalidatePath("/reports");
    return { success: true };
  } catch (error) {
    console.error("Error deleting all data:", error);
    return { success: false, error: "Failed to delete all data" };
  }
}
