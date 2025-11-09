import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { TrendingDown, Home, CreditCard, Zap, Wifi, Phone } from 'lucide-react';

interface ExpenseStat {
  total_expense: number;
}

interface FixedExpense {
  id: string;
  name: string;
  amount: number;
  budgetLimit?: number;
  dueDate: number; // день месяца
  category: 'utilities' | 'rent' | 'credit' | 'subscription' | 'other';
  isPaid: boolean;
}

interface ExpensesPanelProps {
  stats?: ExpenseStat;
}

const categoryIcons = {
  utilities: Zap,
  rent: Home,
  credit: CreditCard,
  subscription: Wifi,
  other: Phone,
};

const categoryLabels = {
  utilities: 'Коммуналка',
  rent: 'Аренда',
  credit: 'Кредит',
  subscription: 'Подписка',
  other: 'Другое',
};

export function ExpensesPanel({ stats }: ExpensesPanelProps) {
  // Пример фиксированных расходов - позже можно сделать динамическими
  const fixedExpenses: FixedExpense[] = [
    { id: '1', name: 'Аренда квартиры', amount: 150000, budgetLimit: 150000, dueDate: 1, category: 'rent', isPaid: true },
    { id: '2', name: 'Коммунальные услуги', amount: 25000, budgetLimit: 30000, dueDate: 10, category: 'utilities', isPaid: false },
    { id: '3', name: 'Интернет и ТВ', amount: 8000, budgetLimit: 10000, dueDate: 15, category: 'subscription', isPaid: true },
    { id: '4', name: 'Кредит на авто', amount: 80000, budgetLimit: 80000, dueDate: 5, category: 'credit', isPaid: false },
    { id: '5', name: 'Телефон', amount: 5000, budgetLimit: 7000, dueDate: 20, category: 'subscription', isPaid: true },
  ];

  const totalFixed = fixedExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-4">
      {/* Общая статистика расходов */}
      <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950 border-red-200 dark:border-red-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2 text-red-700 dark:text-red-400">
            <TrendingDown className="w-5 h-5" />
            Общие расходы
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-red-600 dark:text-red-400">
            {stats?.total_expense.toLocaleString() || '0'} ₸
          </p>
          <p className="text-sm text-muted-foreground mt-1">за текущий месяц</p>
        </CardContent>
      </Card>

      {/* Фиксированные платежи */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Ежемесячные платежи</CardTitle>
            <Badge variant="outline" className="font-normal">
              {totalFixed.toLocaleString()} ₸
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {fixedExpenses.map((expense) => {
            const Icon = categoryIcons[expense.category];
            const progress = expense.budgetLimit
              ? (expense.amount / expense.budgetLimit) * 100
              : 0;

            return (
              <div
                key={expense.id}
                className="space-y-2 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`p-2 rounded-full ${
                      expense.isPaid
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : 'bg-orange-100 dark:bg-orange-900/30'
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        expense.isPaid
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-orange-600 dark:text-orange-400'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{expense.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant={expense.isPaid ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {expense.isPaid ? 'Оплачено' : `До ${expense.dueDate} числа`}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {categoryLabels[expense.category]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-2">
                    <p className="font-semibold text-red-600 dark:text-red-400">
                      -{expense.amount.toLocaleString()} ₸
                    </p>
                    {expense.budgetLimit && (
                      <p className="text-xs text-muted-foreground">
                        из {expense.budgetLimit.toLocaleString()} ₸
                      </p>
                    )}
                  </div>
                </div>

                {/* Прогресс-бар бюджета */}
                {expense.budgetLimit && (
                  <div className="space-y-1">
                    <Progress
                      value={progress}
                      className={`h-1.5 ${
                        progress > 90
                          ? '[&>div]:bg-red-500'
                          : progress > 70
                          ? '[&>div]:bg-orange-500'
                          : '[&>div]:bg-emerald-500'
                      }`}
                    />
                    <p className="text-xs text-muted-foreground text-right">
                      {progress.toFixed(0)}% от бюджета
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Кнопка добавления нового платежа */}
          <button className="w-full p-3 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-accent/50 transition-colors text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-2">
            <span>+</span>
            <span>Добавить ежемесячный платеж</span>
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
