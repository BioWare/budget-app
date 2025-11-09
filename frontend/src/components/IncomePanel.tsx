import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, Wallet, Briefcase, PiggyBank } from 'lucide-react';

interface IncomeStat {
  total_income: number;
}

interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'weekly' | 'one-time';
  icon: 'wallet' | 'briefcase' | 'piggy-bank';
}

interface IncomePanelProps {
  stats?: IncomeStat;
}

const iconMap = {
  wallet: Wallet,
  briefcase: Briefcase,
  'piggy-bank': PiggyBank,
};

const frequencyLabels = {
  monthly: 'Ежемесячно',
  weekly: 'Еженедельно',
  'one-time': 'Разовый',
};

export function IncomePanel({ stats }: IncomePanelProps) {
  // Пример источников дохода - позже можно сделать динамическими
  const incomeSources: IncomeSource[] = [
    { id: '1', name: 'Основная зарплата', amount: 500000, frequency: 'monthly', icon: 'briefcase' },
    { id: '2', name: 'Фриланс', amount: 150000, frequency: 'monthly', icon: 'wallet' },
    { id: '3', name: 'Инвестиции', amount: 50000, frequency: 'monthly', icon: 'piggy-bank' },
  ];

  return (
    <div className="space-y-4">
      {/* Общая статистика доходов */}
      <Card className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950 dark:to-green-950 border-emerald-200 dark:border-emerald-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <TrendingUp className="w-5 h-5" />
            Общий доход
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats?.total_income.toLocaleString() || '0'} ₸
          </p>
          <p className="text-sm text-muted-foreground mt-1">за текущий месяц</p>
        </CardContent>
      </Card>

      {/* Источники дохода */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Источники дохода</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {incomeSources.map((source) => {
            const Icon = iconMap[source.icon];
            return (
              <div
                key={source.id}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="p-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                    <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{source.name}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {frequencyLabels[source.frequency]}
                    </Badge>
                  </div>
                </div>
                <div className="text-right ml-2">
                  <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                    +{source.amount.toLocaleString()} ₸
                  </p>
                </div>
              </div>
            );
          })}

          {/* Кнопка добавления нового источника дохода */}
          <button className="w-full p-3 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-accent/50 transition-colors text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-2">
            <span>+</span>
            <span>Добавить источник дохода</span>
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
