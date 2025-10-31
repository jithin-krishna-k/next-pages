import React, { useState } from 'react';
import { X, Star, TrendingUp, Calendar, DollarSign, Clock, CheckCircle, XCircle, Pause, Ban, UserCheck, CreditCard } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Consultant } from '../../types';
import { formatDate, formatCurrency, getInitials } from '../../utils/format';

interface ConsultantProfileProps {
  consultant: Consultant;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Consultant>) => void;
  onAction: (action: string, consultant: Consultant) => void;
}

export const ConsultantProfile: React.FC<ConsultantProfileProps> = ({
  consultant,
  onClose,
  onUpdate,
  onAction,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'earnings' | 'reviews'>('overview');

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      'draft': { variant: 'neutral', label: 'Draft' },
      'pending_kyc': { variant: 'pending', label: 'Pending KYC' },
      'under_review': { variant: 'warning', label: 'Under Review' },
      'approved': { variant: 'approved', label: 'Approved' },
      'live': { variant: 'success', label: 'Live' },
      'suspended': { variant: 'warning', label: 'Suspended' },
      'banned': { variant: 'error', label: 'Banned' },
      'archived': { variant: 'neutral', label: 'Archived' },
    };
    const config = variants[status] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getSessionStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      'scheduled': { variant: 'info', label: 'Scheduled' },
      'completed': { variant: 'success', label: 'Completed' },
      'cancelled': { variant: 'neutral', label: 'Cancelled' },
      'no_show': { variant: 'error', label: 'No Show' },
    };
    const config = variants[status] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant} size="sm">{config.label}</Badge>;
  };

  const getPayoutStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      'pending': { variant: 'pending', label: 'Pending' },
      'processing': { variant: 'info', label: 'Processing' },
      'completed': { variant: 'success', label: 'Completed' },
      'failed': { variant: 'error', label: 'Failed' },
    };
    const config = variants[status] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant} size="sm">{config.label}</Badge>;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-bp-yellow fill-current' : 'text-bp-grey-200'}`}
      />
    ));
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: UserCheck },
    { id: 'sessions', label: 'Sessions', icon: Calendar },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'reviews', label: 'Reviews', icon: Star },
  ];

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title=""
      size="xl"
      className="max-w-6xl"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-bp-grey-200 rounded-full flex items-center justify-center overflow-hidden">
              {consultant.avatar ? (
                <img 
                  src={consultant.avatar} 
                  alt={consultant.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-bp-h2 font-medium text-bp-grey-500">
                  {getInitials(consultant.name)}
                </span>
              )}
            </div>
            <div>
              <h2 className="text-bp-h2 font-bold text-bp-black">{consultant.name}</h2>
              <p className="text-bp-body text-bp-grey-500 mb-2">{consultant.email}</p>
              <div className="flex items-center space-x-3">
                {getStatusBadge(consultant.status)}
                {consultant.payoutLocked && (
                  <Badge variant="warning" size="sm">Payout Locked</Badge>
                )}
                <div className="flex items-center space-x-1">
                  {renderStars(consultant.rating)}
                  <span className="text-bp-small text-bp-grey-500 ml-2">
                    {consultant.rating.toFixed(1)} ({consultant.reviews.length} reviews)
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-bp-green bg-opacity-10 rounded-full mx-auto mb-2">
                <DollarSign className="w-5 h-5 text-bp-green" />
              </div>
              <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.totalEarnings)}</p>
              <p className="text-bp-small text-bp-grey-500">Total Earnings</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-bp-blue bg-opacity-10 rounded-full mx-auto mb-2">
                <Calendar className="w-5 h-5 text-bp-blue" />
              </div>
              <p className="text-bp-h3 font-bold text-bp-black">{consultant.totalSessions}</p>
              <p className="text-bp-small text-bp-grey-500">Total Sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-bp-yellow bg-opacity-10 rounded-full mx-auto mb-2">
                <Star className="w-5 h-5 text-bp-yellow" />
              </div>
              <p className="text-bp-h3 font-bold text-bp-black">{consultant.rating.toFixed(1)}</p>
              <p className="text-bp-small text-bp-grey-500">Average Rating</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-bp-red bg-opacity-10 rounded-full mx-auto mb-2">
                <Clock className="w-5 h-5 text-bp-red" />
              </div>
              <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.hourlyRate || 0)}</p>
              <p className="text-bp-small text-bp-grey-500">Hourly Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-bp-grey-200">
          <div className="flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'primary' : 'ghost'}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 rounded-b-none border-b-2 ${
                    activeTab === tab.id 
                      ? 'border-bp-yellow bg-bp-yellow bg-opacity-10' 
                      : 'border-transparent hover:border-bp-grey-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-96">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h3 className="text-bp-h3 font-semibold text-bp-black">Basic Information</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">Phone</label>
                      <p className="text-bp-body text-bp-black mt-1">{consultant.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">Joined Date</label>
                      <p className="text-bp-body text-bp-black mt-1">{formatDate(consultant.joinedDate)}</p>
                    </div>
                    <div>
                      <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">Manager</label>
                      <p className="text-bp-body text-bp-black mt-1">{consultant.manager || 'Not assigned'}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="text-bp-h3 font-semibold text-bp-black">Bio</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-bp-body text-bp-grey-500">{consultant.bio || 'No bio provided'}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h3 className="text-bp-h3 font-semibold text-bp-black">Specializations</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {consultant.specializations.map((spec, index) => (
                        <Badge key={index} variant="info">{spec}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="text-bp-h3 font-semibold text-bp-black">Tags</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {consultant.tags.map((tag, index) => (
                        <Badge key={index} variant="neutral">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="text-bp-h3 font-semibold text-bp-black">KYC Documents</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {consultant.kycDocuments.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-bp-grey-100 rounded">
                          <span className="text-bp-small text-bp-black">{doc}</span>
                          <Button size="sm" variant="ghost">View</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'sessions' && (
            <Card>
              <CardHeader>
                <h3 className="text-bp-h3 font-semibold text-bp-black">Session History</h3>
              </CardHeader>
              <CardContent>
                {consultant.sessions.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Client</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Earnings</TableHead>
                        <TableHead>Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {consultant.sessions.map((session) => (
                        <TableRow key={session.id}>
                          <TableCell className="font-medium">{session.clientName}</TableCell>
                          <TableCell>{formatDate(session.date)}</TableCell>
                          <TableCell>{session.duration} min</TableCell>
                          <TableCell>{getSessionStatusBadge(session.status)}</TableCell>
                          <TableCell>{formatCurrency(session.earnings)}</TableCell>
                          <TableCell>
                            {session.rating ? (
                              <div className="flex items-center space-x-1">
                                {renderStars(session.rating)}
                              </div>
                            ) : (
                              <span className="text-bp-grey-500">-</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-bp-grey-300 mx-auto mb-4" />
                    <p className="text-bp-body text-bp-grey-500">No sessions yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeTab === 'earnings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-bp-small text-bp-grey-500 mb-1">This Month</p>
                    <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.earnings.thisMonth)}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-bp-small text-bp-grey-500 mb-1">Last Month</p>
                    <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.earnings.lastMonth)}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-bp-small text-bp-grey-500 mb-1">Total Earnings</p>
                    <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.earnings.total)}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-bp-small text-bp-grey-500 mb-1">Pending</p>
                    <p className="text-bp-h3 font-bold text-bp-black">{formatCurrency(consultant.earnings.pending)}</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <h3 className="text-bp-h3 font-semibold text-bp-black">Payout History</h3>
                </CardHeader>
                <CardContent>
                  {consultant.payouts.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Amount</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {consultant.payouts.map((payout) => (
                          <TableRow key={payout.id}>
                            <TableCell className="font-medium">{formatCurrency(payout.amount)}</TableCell>
                            <TableCell>{formatDate(payout.date)}</TableCell>
                            <TableCell>{payout.method}</TableCell>
                            <TableCell>{getPayoutStatusBadge(payout.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="text-center py-8">
                      <CreditCard className="w-12 h-12 text-bp-grey-300 mx-auto mb-4" />
                      <p className="text-bp-body text-bp-grey-500">No payouts yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'reviews' && (
            <Card>
              <CardHeader>
                <h3 className="text-bp-h3 font-semibold text-bp-black">Client Reviews</h3>
              </CardHeader>
              <CardContent>
                {consultant.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {consultant.reviews.map((review) => (
                      <div key={review.id} className="border-b border-bp-grey-200 pb-4 last:border-b-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium text-bp-black">{review.clientName}</p>
                            <div className="flex items-center space-x-1 mt-1">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                          <span className="text-bp-small text-bp-grey-500">{formatDate(review.date)}</span>
                        </div>
                        <p className="text-bp-body text-bp-grey-500">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Star className="w-12 h-12 text-bp-grey-300 mx-auto mb-4" />
                    <p className="text-bp-body text-bp-grey-500">No reviews yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-6 border-t border-bp-grey-200">
          {consultant.status === 'pending_kyc' && (
            <>
              <Button 
                onClick={() => onAction('approve', consultant)}
                className="flex items-center space-x-1"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Approve KYC</span>
              </Button>
              <Button 
                variant="danger"
                onClick={() => onAction('reject', consultant)}
                className="flex items-center space-x-1"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject</span>
              </Button>
              <Button 
                variant="secondary"
                onClick={() => onAction('request_modification', consultant)}
                className="flex items-center space-x-1"
              >
                <XCircle className="w-4 h-4" />
                <span>Request Modification</span>
              </Button>
            </>
          )}
          
          {(consultant.status === 'approved' || consultant.status === 'live') && (
            <Button 
              variant="secondary"
              onClick={() => onAction('suspend', consultant)}
              className="flex items-center space-x-1"
            >
              <Pause className="w-4 h-4" />
              <span>Suspend</span>
            </Button>
          )}
          
          {consultant.status !== 'banned' && (
            <Button 
              variant="danger"
              onClick={() => onAction('ban', consultant)}
              className="flex items-center space-x-1"
            >
              <Ban className="w-4 h-4" />
              <span>Ban</span>
            </Button>
          )}
          
          <Button 
            variant="secondary"
            onClick={() => onAction('toggle_payout', consultant)}
            className="flex items-center space-x-1"
          >
            <DollarSign className="w-4 h-4" />
            <span>{consultant.payoutLocked ? 'Unlock' : 'Lock'} Payout</span>
          </Button>
          
          <Button 
            variant="secondary"
            className="flex items-center space-x-1"
          >
            <UserCheck className="w-4 h-4" />
            <span>Assign Manager</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
};