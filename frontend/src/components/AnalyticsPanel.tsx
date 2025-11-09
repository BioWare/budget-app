import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { BarChart3, PieChart, TrendingUp, Wallet, AlertCircle } from 'lucide-react';

interface Stats {
  total_income: number;
  total_expense: number;
  balance: number;
}

interface AnalyticsPanelProps {
  stats?: Stats;
}

export function AnalyticsPanel({ stats }: AnalyticsPanelProps) {
  const balance = stats?.balance || 0;
  const income = stats?.total_income || 0;
  const expense = stats?.total_expense || 0;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : '0';

  // Пример данных для категорий расходов
  const expenseCategories = [
    { name: 'Жилье', amount: 175000, percentage: 35, color: 'bg-blue-500' },
    { name: 'Транспорт', amount: 100000, percentage: 20, color: 'bg-purple-500' },
    { name: 'Продукты', amount: 75000, percentage: 15, color: 'bg-green-500' },
    { name: 'Развлечения', amount: 50000, percentage: 10, color: 'bg-orange-500' },
    { name: 'Прочее', amount: 100000, percentage: 20, color: 'bg-gray-500' },
  ];

  return (
    <div className="space-y-4">
      {/* Основной баланс */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2 text-blue-700 dark:text-blue-400">
            <Wallet className="w-5 h-5" />
            Текущий баланс
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`text-3xl font-bold ${
            balance >= 0
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-red-600 dark:text-red-400'
          }`}>
            {balance.toLocaleString()} ₸
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant={balance >= 0 ? "default" : "destructive"} className="text-xs">
              {balance >= 0 ? 'Профицит' : 'Дефицит'}
            </Badge>
            <span className="text-xs text-muted-foreground">
              Норма накопления: {savingsRate}%
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Краткая статистика */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Сводка за месяц
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Доходы</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              +{income.toLocaleString()} ₸
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Расходы</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              -{expense.toLocaleString()} ₸
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-medium">Итого</span>
            <span className={`font-bold ${
              balance >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-red-600 dark:text-red-400'
            }`}>
              {balance >= 0 ? '+' : ''}{balance.toLocaleString()} ₸
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Распределение расходов */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <PieChart className="w-4 h-4" />
            Расходы по категориям
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {expenseCategories.map((category) => (
            <div key={category.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{category.name}</span>
                <span className="font-medium">
                  {category.amount.toLocaleString()} ₸
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${category.color} transition-all duration-300`}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-10 text-right">
                  {category.percentage}%
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Финансовые рекомендации */}
      <Card className="border-orange-200 dark:border-orange-900">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2 text-orange-700 dark:text-orange-400">
            <AlertCircle className="w-4 h-4" />
            Рекомендации
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-sm space-y-1">
            <p className="flex items-start gap-2">
              <span className="text-orange-600 dark:text-orange-400 mt-0.5">•</span>
              <span className="text-muted-foreground">
                Рекомендуемая норма накопления: 20-30%
              </span>
            </p>
            {parseFloat(savingsRate) < 20 && (
              <p className="flex items-start gap-2">
                <span className="text-orange-600 dark:text-orange-400 mt-0.5">•</span>
                <span className="text-muted-foreground">
                  Попробуйте сократить расходы на развлечения
                </span>
              </p>
            )}
            {balance < 0 && (
              <p className="flex items-start gap-2">
                <span className="text-red-600 dark:text-red-400 mt-0.5">•</span>
                <span className="text-muted-foreground">
                  Внимание: расходы превышают доходы
                </span>
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Место для будущих графиков */}
      <Card className="border-dashed">
        <CardContent className="py-8">
          <div className="text-center text-muted-foreground space-y-2">
            <TrendingUp className="w-8 h-8 mx-auto opacity-50" />
            <p className="text-sm">Графики появятся здесь</p>
            <p className="text-xs">Динамика доходов и расходов</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
