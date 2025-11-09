import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { getCategories, getTransactions, createTransaction, deleteTransaction, getStats } from './api/client';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table';
import { Separator } from './components/ui/separator';
import { IncomePanel } from './components/IncomePanel';
import { ExpensesPanel } from './components/ExpensesPanel';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { ChevronDown, ChevronUp } from 'lucide-react';

const queryClient = new QueryClient();

function BudgetApp() {
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [showTransactionForm, setShowTransactionForm] = useState(false);

    const qc = useQueryClient();

    const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: async () => (await getCategories()).data });
    const { data: transactions } = useQuery({ queryKey: ['transactions'], queryFn: async () => (await getTransactions()).data });
    const { data: stats } = useQuery({ queryKey: ['stats'], queryFn: async () => (await getStats()).data });

    const createMutation = useMutation({
        mutationFn: createTransaction,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['stats'] });
            setAmount('');
            setCategoryId('');
            setDescription('');
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteTransaction,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['stats'] });
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createMutation.mutate({
            amount: parseFloat(amount),
            category_id: parseInt(categoryId),
            description,
            date: new Date(date).toISOString(),
        });
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Шапка приложения */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <h1 className="text-xl sm:text-2xl font-bold">Личный Бюджет</h1>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowTransactionForm(!showTransactionForm)}
                        className="gap-2"
                    >
                        {showTransactionForm ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        <span className="hidden sm:inline">Добавить транзакцию</span>
                        <span className="sm:hidden">+</span>
                    </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Форма добавления транзакции (сворачиваемая) */}
                {showTransactionForm && (
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle className="text-lg">Добавить транзакцию</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div>
                                    <Label>Сумма</Label>
                                    <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
                                </div>
                                <div>
                                    <Label>Категория</Label>
                                    <Select value={categoryId} onValueChange={setCategoryId} required>
                                        <SelectTrigger><SelectValue placeholder="Выбрать" /></SelectTrigger>
                                        <SelectContent>
                                            {categories?.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label>Дата</Label>
                                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                                </div>
                                <div>
                                    <Label>Описание</Label>
                                    <Input value={description} onChange={(e) => setDescription(e.target.value)} />
                                </div>
                                <Button type="submit" className="sm:col-span-2 lg:col-span-4">Добавить</Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Трехколоночная адаптивная сетка */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Левая колонка - Доходы */}
                    <div className="lg:col-span-1">
                        <IncomePanel stats={stats} />
                    </div>

                    {/* Центральная колонка - Расходы */}
                    <div className="lg:col-span-1">
                        <ExpensesPanel stats={stats} />
                    </div>

                    {/* Правая колонка - Аналитика */}
                    <div className="lg:col-span-1">
                        <AnalyticsPanel stats={stats} />
                    </div>
                </div>

                <Separator className="my-6" />

                {/* Список транзакций */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">История транзакций</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {/* Мобильная версия - карточки */}
                        <div className="block lg:hidden space-y-3">
                            {transactions?.map((tr) => (
                                <div key={tr.id} className="p-4 rounded-lg border bg-card space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">
                                            {new Date(tr.date).toLocaleDateString('ru-RU')}
                                        </span>
                                        <span className={`font-bold ${tr.category.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                                            {tr.category.type === 'income' ? '+' : '-'}{tr.amount.toLocaleString()} ₸
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-medium">{tr.category.name}</p>
                                        {tr.description && (
                                            <p className="text-sm text-muted-foreground">{tr.description}</p>
                                        )}
                                    </div>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        className="w-full"
                                        onClick={() => deleteMutation.mutate(tr.id)}
                                    >
                                        Удалить
                                    </Button>
                                </div>
                            ))}
                        </div>

                        {/* Десктопная версия - таблица */}
                        <div className="hidden lg:block">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Дата</TableHead>
                                        <TableHead>Категория</TableHead>
                                        <TableHead>Описание</TableHead>
                                        <TableHead className="text-right">Сумма</TableHead>
                                        <TableHead className="w-24"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {transactions?.map((tr) => (
                                        <TableRow key={tr.id}>
                                            <TableCell className="whitespace-nowrap">
                                                {new Date(tr.date).toLocaleDateString('ru-RU')}
                                            </TableCell>
                                            <TableCell>{tr.category.name}</TableCell>
                                            <TableCell className="max-w-xs truncate">{tr.description}</TableCell>
                                            <TableCell className={`text-right font-semibold whitespace-nowrap ${tr.category.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                                                {tr.category.type === 'income' ? '+' : '-'}{tr.amount.toLocaleString()} ₸
                                            </TableCell>
                                            <TableCell>
                                                <Button variant="destructive" size="sm" onClick={() => deleteMutation.mutate(tr.id)}>
                                                    Удалить
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        {(!transactions || transactions.length === 0) && (
                            <div className="text-center py-8 text-muted-foreground">
                                <p>Пока нет транзакций</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BudgetApp />
        </QueryClientProvider>
    );
}
