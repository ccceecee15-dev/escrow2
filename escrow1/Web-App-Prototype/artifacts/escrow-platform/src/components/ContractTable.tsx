import React, { useState } from 'react';
import { Link } from 'wouter';
import { ArrowUpDown, ChevronRight } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { StatusBadge } from './StatusBadge';
import { mockContracts } from '@/lib/mockData';
import { cn } from '@/lib/utils';

type SortField = 'id' | 'title' | 'escrowAmount' | 'dueDate' | 'status';

export function ContractTable({ className }: { className?: string }) {
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedContracts = [...mockContracts].sort((a, b) => {
    let comparison = 0;
    if (a[sortField] > b[sortField]) comparison = 1;
    if (a[sortField] < b[sortField]) comparison = -1;
    return sortAsc ? comparison : -comparison;
  });

  return (
    <FrostedCard className={cn("overflow-hidden flex flex-col", className)}>
      <div className="p-6 border-b border-white/5">
        <h3 className="font-semibold text-lg">Active Contracts</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground bg-white/5 uppercase">
            <tr>
              <th className="px-6 py-3 font-medium cursor-pointer hover:text-foreground transition-colors" onClick={() => handleSort('id')}>
                <div className="flex items-center gap-1">ID <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className="px-6 py-3 font-medium cursor-pointer hover:text-foreground transition-colors" onClick={() => handleSort('title')}>
                <div className="flex items-center gap-1">Title <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className="px-6 py-3 font-medium cursor-pointer hover:text-foreground transition-colors" onClick={() => handleSort('escrowAmount')}>
                <div className="flex items-center gap-1">Amount <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className="px-6 py-3 font-medium cursor-pointer hover:text-foreground transition-colors" onClick={() => handleSort('dueDate')}>
                <div className="flex items-center gap-1">Due Date <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className="px-6 py-3 font-medium cursor-pointer hover:text-foreground transition-colors" onClick={() => handleSort('status')}>
                <div className="flex items-center gap-1">Status <ArrowUpDown className="h-3 w-3" /></div>
              </th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedContracts.map((contract) => (
              <tr key={contract.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-mono text-xs">{contract.id}</td>
                <td className="px-6 py-4 font-medium text-foreground">{contract.title}</td>
                <td className="px-6 py-4">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(contract.escrowAmount)}
                </td>
                <td className="px-6 py-4 text-muted-foreground">
                  {new Date(contract.dueDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={contract.status as any} />
                </td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/contract/${contract.id}`} className="inline-flex items-center justify-center p-2 rounded-md hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors" data-testid={`view-contract-${contract.id}`}>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FrostedCard>
  );
}
