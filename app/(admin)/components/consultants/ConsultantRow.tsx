import React from 'react';
import { Eye, CheckCircle, XCircle, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TableRow, TableCell } from '../ui/Table';
import { Consultant } from '../../types';
import { formatDate, formatCurrency, getInitials } from '../../utils/format';

interface ConsultantRowProps {
  consultant: Consultant;
  isSelected: boolean;
  onSelect: (id: string, selected: boolean) => void;
  onView: (consultant: Consultant) => void;
  onAction: (action: string, consultant: Consultant) => void;
}

const STATUS_VARIANTS = {
  'draft': { variant: 'neutral', label: 'Draft' },
  'pending_kyc': { variant: 'pending', label: 'Pending KYC' },
  'under_review': { variant: 'warning', label: 'Under Review' },
  'approved': { variant: 'approved', label: 'Approved' },
  'live': { variant: 'success', label: 'Live' },
  'suspended': { variant: 'warning', label: 'Suspended' },
  'banned': { variant: 'error', label: 'Banned' },
  'archived': { variant: 'neutral', label: 'Archived' },
} as const;

export const ConsultantRow: React.FC<ConsultantRowProps> = React.memo(({
  consultant,
  isSelected,
  onSelect,
  onView,
  onAction,
}) => {
  const getStatusBadge = (status: string) => {
    const config = STATUS_VARIANTS[status as keyof typeof STATUS_VARIANTS] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant as any}>{config.label}</Badge>;
  };

  return (
    <TableRow>
      <TableCell>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(consultant.id, e.target.checked)}
          className="w-4 h-4 text-bp-yellow bg-bp-white border-bp-grey-200 rounded focus:ring-bp-yellow focus:ring-2"
        />
      </TableCell>
      <TableCell>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-bp-grey-200 rounded-full flex items-center justify-center overflow-hidden">
            {consultant.avatar ? (
              <img 
                src={consultant.avatar} 
                alt={consultant.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-bp-small font-medium text-bp-grey-500">
                {getInitials(consultant.name)}
              </span>
            )}
          </div>
          <div>
            <p className="font-medium text-bp-black">{consultant.name}</p>
            <p className="text-bp-small text-bp-grey-500">{consultant.email}</p>
            {consultant.payoutLocked && (
              <Badge variant="warning" size="sm">Payout Locked</Badge>
            )}
          </div>
        </div>
      </TableCell>
      <TableCell>
        {getStatusBadge(consultant.status)}
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {consultant.specializations.slice(0, 2).map((spec, index) => (
            <Badge key={index} variant="neutral" size="sm">{spec}</Badge>
          ))}
          {consultant.specializations.length > 2 && (
            <Badge variant="neutral" size="sm">+{consultant.specializations.length - 2}</Badge>
          )}
        </div>
      </TableCell>
      <TableCell>
        <div>
          <p className="font-medium text-bp-black">{formatCurrency(consultant.totalEarnings)}</p>
          <p className="text-bp-small text-bp-grey-500">{consultant.totalSessions} sessions</p>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center space-x-1">
          <span className="text-bp-body font-medium">{consultant.rating.toFixed(1)}</span>
          <span className="text-bp-yellow">★</span>
          <span className="text-bp-small text-bp-grey-500">({consultant.reviews.length})</span>
        </div>
      </TableCell>
      <TableCell>
        <div>
          <p>{formatDate(consultant.joinedDate)}</p>
          {consultant.timeInCurrentStatus && (
            <div className="mt-1">
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-bp-grey-200 rounded-full h-1">
                  <div 
                    className={`h-1 rounded-full transition-all duration-300 ${
                      consultant.timeInCurrentStatus > 168 ? 'bg-bp-red' : 
                      consultant.timeInCurrentStatus > 72 ? 'bg-bp-yellow' : 'bg-bp-green'
                    }`}
                    style={{ 
                      width: `${Math.min((consultant.timeInCurrentStatus / 168) * 100, 100)}%` 
                    }}
                  />
                </div>
                <span className="text-bp-small text-bp-grey-500">
                  {consultant.timeInCurrentStatus}h
                </span>
              </div>
            </div>
          )}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onView(consultant)}
            className="flex items-center space-x-1"
          >
            <Eye className="w-4 h-4" />
            <span>View</span>
          </Button>
          
          {consultant.status === 'pending_kyc' && (
            <>
              <Button
                size="sm"
                onClick={() => onAction('approve', consultant)}
                className="flex items-center space-x-1"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Approve</span>
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => onAction('reject', consultant)}
                className="flex items-center space-x-1"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject</span>
              </Button>
            </>
          )}
          
          <div className="relative">
            <Button
              size="sm"
              variant="ghost"
              className="p-1"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </TableCell>
    </TableRow>
  );
});