import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList, Transaction } from './components/TransactionList';
import { CategoryChart } from './components/CategoryChart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

const STORAGE_KEY = 'spendee-transactions';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions([...transactions, newTransaction]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">บันทึกรายรับ-รายจ่าย</h1>
          <p className="text-muted-foreground mt-1">จัดการการเงินส่วนตัวอย่างง่ายดาย</p>
        </header>

        <Dashboard
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="transactions">รายการ</TabsTrigger>
            <TabsTrigger value="chart">กราฟ</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </TabsContent>

          <TabsContent value="chart">
            <CategoryChart transactions={transactions} />
          </TabsContent>
        </Tabs>

        <TransactionForm onAddTransaction={handleAddTransaction} />
      </div>
    </div>
  );
}
