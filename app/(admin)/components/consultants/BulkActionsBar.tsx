import React from 'react';
import { CheckCircle, Pause, Archive, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface BulkActionsBarProps {
  selectedCount: number;
  onAction: (action: string) => void;
  onClear: () => void;
}

export const BulkActionsBar: React.FC<BulkActionsBarProps> = ({
  selectedCount,
  onAction,
  onClear,
}) => {
  return (
    <Card className="border-bp-yellow bg-bp-yellow bg-opacity-5">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-bp-body font-medium text-bp-black">
            {selectedCount} consultant{selectedCount !== 1 ? 's' : ''} selected
          </span>
          
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              onClick={() => onAction('approve')}
              className="flex items-center space-x-1"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Approve</span>
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onAction('suspend')}
              className="flex items-center space-x-1"
            >
              <Pause className="w-4 h-4" />
              <span>Suspend</span>
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onAction('archive')}
              className="flex items-center space-x-1"
            >
              <Archive className="w-4 h-4" />
              <span>Archive</span>
            </Button>
          </div>
        </div>
        
        <Button
          size="sm"
          variant="ghost"
          onClick={onClear}
          className="flex items-center space-x-1"
        >
          <X className="w-4 h-4" />
          <span>Clear Selection</span>
        </Button>
      </div>
    </Card>
  );
};