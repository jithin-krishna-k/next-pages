import React from 'react';
import { KPICard } from '../components/dashboard/KPICard';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { mockKPIs, mockServices, mockConsultants } from '../data/mockData';
import { formatDate } from '../utils/format';

export const Dashboard: React.FC = () => {
  const recentServices = mockServices.slice(0, 5);
  const pendingConsultants = mockConsultants.filter(c => c.status === 'pending_kyc' || c.status === 'pending_service').slice(0, 3);

  return (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mockKPIs.map((kpi, index) => (
          <KPICard
            key={index}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType}
            sparkline={kpi.sparkline}
            format={kpi.label.toLowerCase().includes('revenue') || kpi.label.toLowerCase().includes('escrow') ? 'currency' : 'number'}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Services */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-bp-h3 font-semibold text-bp-black">Recent Service Submissions</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-bp-black">{service.title}</p>
                        <p className="text-bp-small text-bp-grey-500">{service.consultant}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={service.status === 'approved' ? 'approved' : service.status === 'rejected' ? 'rejected' : 'pending'}>
                        {service.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-bp-grey-500">
                      {formatDate(service.submittedAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pending Consultants */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-bp-h3 font-semibold text-bp-black">Pending Consultant Reviews</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingConsultants.map((consultant) => (
                <div key={consultant.id} className="flex items-center justify-between p-4 border border-bp-grey-200 rounded-bp">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-bp-grey-200 rounded-full flex items-center justify-center">
                      {consultant.avatar ? (
                        <img 
                          src={consultant.avatar} 
                          alt={consultant.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-bp-small font-medium text-bp-grey-500">
                          {consultant.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-bp-black">{consultant.name}</p>
                      <p className="text-bp-small text-bp-grey-500">{consultant.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={consultant.status === 'pending_kyc' ? 'pending' : 'info'}>
                      {consultant.status.replace('_', ' ')}
                    </Badge>
                    <Button size="sm" variant="secondary">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};