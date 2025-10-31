"use client";

import React from 'react';
import { ChevronUp, ChevronDown, MoreHorizontal } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from './Button';

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export const Table: React.FC<TableProps> = ({ className, ...props }) => {
  return (
    <div className="overflow-x-auto border border-bp-grey-200 rounded-bp">
      <table className={cn('w-full', className)} {...props} />
    </div>
  );
};

interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableHeader: React.FC<TableHeaderProps> = ({ className, ...props }) => {
  return <thead className={cn('bg-bp-grey-100', className)} {...props} />;
};

interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableBody: React.FC<TableBodyProps> = ({ className, ...props }) => {
  return <tbody className={cn('divide-y divide-bp-grey-200 bg-bp-white', className)} {...props} />;
};

interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  hover?: boolean;
  selected?: boolean;
}

export const TableRow: React.FC<TableRowProps> = ({ 
  className, 
  hover = true, 
  selected = false, 
  ...props 
}) => {
  return (
    <tr
      className={cn(
        'transition-colors',
        hover && 'hover:bg-bp-grey-100',
        selected && 'bg-bp-yellow bg-opacity-10',
        className
      )}
      {...props}
    />
  );
};

interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sortDirection?: 'asc' | 'desc' | null;
  onSort?: () => void;
}

export const TableHead: React.FC<TableHeadProps> = ({ 
  className, 
  children,
  sortable = false,
  sortDirection = null,
  onSort,
  ...props 
}) => {
  const content = sortable ? (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={onSort}
      className="h-auto p-0 font-semibold text-bp-black hover:bg-transparent"
    >
      <span>{children}</span>
      {sortDirection === 'asc' && <ChevronUp className="w-4 h-4 ml-1" />}
      {sortDirection === 'desc' && <ChevronDown className="w-4 h-4 ml-1" />}
      {sortDirection === null && <div className="w-4 ml-1" />}
    </Button>
  ) : (
    children
  );

  return (
    <th
      className={cn(
        'px-6 py-4 text-left text-bp-body font-semibold text-bp-black',
        className
      )}
      {...props}
    >
      {content}
    </th>
  );
};

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {}

export const TableCell: React.FC<TableCellProps> = ({ className, ...props }) => {
  return (
    <td
      className={cn('px-6 py-4 text-bp-body text-bp-black', className)}
      {...props}
    />
  );
};

interface TableActionsProps {
  children: React.ReactNode;
}

export const TableActions: React.FC<TableActionsProps> = ({ children }) => {
  return (
    <div className="flex items-center space-x-2">
      {children}
    </div>
  );
};