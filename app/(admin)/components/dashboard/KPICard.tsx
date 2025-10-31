import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';
import { formatCurrency } from '../../utils/format';

interface KPICardProps {
  label: string;
  value: number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  sparkline?: number[];
  format?: 'currency' | 'number';
}

export const KPICard: React.FC<KPICardProps> = ({
  label,
  value,
  change,
  changeType,
  sparkline = [],
  format = 'number',
}) => {
  const formatValue = (val: number) => {
    if (format === 'currency') {
      return formatCurrency(val);
    }
    return val.toLocaleString();
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') {
      return <TrendingUp className="w-4 h-4" />;
    } else if (changeType === 'negative') {
      return <TrendingDown className="w-4 h-4" />;
    }
    return <Minus className="w-4 h-4" />;
  };

  const getChangeColor = () => {
    if (changeType === 'positive') {
      return 'text-bp-green';
    } else if (changeType === 'negative') {
      return 'text-bp-red';
    }
    return 'text-bp-grey-500';
  };

  return (
    <Card hover>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-bp-small text-bp-grey-500 font-medium mb-2">{label}</p>
            <p className="text-bp-h2 font-bold text-bp-black mb-3">
              {formatValue(value)}
            </p>
            <div className="flex items-center space-x-1">
              <div className={cn('flex items-center space-x-1', getChangeColor())}>
                {getChangeIcon()}
                <span className="text-bp-small font-medium">
                  {Math.abs(change)}%
                </span>
              </div>
              <span className="text-bp-small text-bp-grey-500">vs last week</span>
            </div>
          </div>
          
          {sparkline.length > 0 && (
            <div className="flex-shrink-0 ml-4">
              <svg width="80" height="40" className="text-bp-yellow">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  points={sparkline
                    .map((point, index) => {
                      const x = (index / (sparkline.length - 1)) * 80;
                      const y = 40 - ((point - Math.min(...sparkline)) / (Math.max(...sparkline) - Math.min(...sparkline))) * 40;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
              </svg>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};