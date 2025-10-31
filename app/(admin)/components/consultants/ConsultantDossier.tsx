import React, { useState } from 'react';
import { MoreHorizontal, CheckCircle, XCircle, Pause, Ban, DollarSign, UserCheck } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal, ModalFooter } from '../ui/Modal';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { Consultant } from '../../types';
import { formatDate, formatCurrency, getInitials } from '../../utils/format';

interface ConsultantDossierProps {
  consultant: Consultant;
  onUpdate: (id: string, updates: Partial<Consultant>) => void;
}

export const ConsultantDossier: React.FC<ConsultantDossierProps> = ({ consultant, onUpdate }) => {
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState<string>('');
  const [reason, setReason] = useState('');
  const [confirmationText, setConfirmationText] = useState('');
  const { addToast } = useToast();

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      'pending_kyc': { variant: 'pending', label: 'Pending KYC' },
      'pending_service': { variant: 'warning', label: 'Pending Service' },
      'approved': { variant: 'approved', label: 'Approved' },
      'live': { variant: 'success', label: 'Live' },
      'suspended': { variant: 'warning', label: 'Suspended' },
      'banned': { variant: 'error', label: 'Banned' },
    };
    const config = variants[status] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleAction = (action: string) => {
    setActionType(action);
    setShowActionModal(true);
    setReason('');
    setConfirmationText('');
  };

  const executeAction = () => {
    const destructiveActions = ['ban', 'suspend'];
    const requiresConfirmation = destructiveActions.includes(actionType);
    
    if (requiresConfirmation && confirmationText !== consultant.id) {
      addToast({
        type: 'error',
        title: 'Invalid confirmation',
        description: 'Please type the consultant ID to confirm this action',
      });
      return;
    }

    if (!reason.trim()) {
      addToast({
        type: 'error',
        title: 'Reason required',
        description: 'Please provide a reason for this action',
      });
      return;
    }

    // Execute the action
    let newStatus = consultant.status;
    
    switch (actionType) {
      case 'approve':
        newStatus = consultant.status === 'pending_kyc' ? 'approved' : 'live';
        break;
      case 'reject':
        newStatus = 'pending_kyc';
        break;
      case 'suspend':
        newStatus = 'suspended';
        break;
      case 'ban':
        newStatus = 'banned';
        break;
    }

    onUpdate(consultant.id, { status: newStatus });
    
    addToast({
      type: 'success',
      title: 'Action completed',
      description: `Consultant has been ${actionType}d successfully`,
    });

    setShowActionModal(false);
  };

  return (
    <>
      <Card hover className="w-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-bp-grey-200 rounded-full flex items-center justify-center overflow-hidden">
                {consultant.avatar ? (
                  <img 
                    src={consultant.avatar} 
                    alt={consultant.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-bp-h3 font-medium text-bp-grey-500">
                    {getInitials(consultant.name)}
                  </span>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-bp-h3 font-semibold text-bp-black">{consultant.name}</h3>
                <p className="text-bp-body text-bp-grey-500 mb-2">{consultant.email}</p>
                {getStatusBadge(consultant.status)}
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">
                  Joined Date
                </label>
                <p className="text-bp-body text-bp-black mt-1">{formatDate(consultant.joinedDate)}</p>
              </div>
              
              <div>
                <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">
                  Total Earnings
                </label>
                <p className="text-bp-body text-bp-black mt-1">{formatCurrency(consultant.totalEarnings)}</p>
              </div>

              {consultant.manager && (
                <div>
                  <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide">
                    Assigned Manager
                  </label>
                  <p className="text-bp-body text-bp-black mt-1">{consultant.manager}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-bp-small font-medium text-bp-grey-500 uppercase tracking-wide mb-2 block">
                  KYC Documents
                </label>
                <div className="space-y-2">
                  {consultant.kycDocuments.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-bp-grey-100 rounded">
                      <span className="text-bp-small text-bp-black">{doc}</span>
                      <Button size="sm" variant="ghost">View</Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-6 border-t border-bp-grey-200">
            <div className="flex flex-wrap gap-2">
              {consultant.status === 'pending_kyc' && (
                <>
                  <Button 
                    size="sm" 
                    onClick={() => handleAction('approve')}
                    className="flex items-center space-x-1"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Approve KYC</span>
                  </Button>
                  <Button 
                    size="sm" 
                    variant="danger"
                    onClick={() => handleAction('reject')}
                    className="flex items-center space-x-1"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject KYC</span>
                  </Button>
                </>
              )}
              
              {(consultant.status === 'approved' || consultant.status === 'live') && (
                <Button 
                  size="sm" 
                  variant="secondary"
                  onClick={() => handleAction('suspend')}
                  className="flex items-center space-x-1"
                >
                  <Pause className="w-4 h-4" />
                  <span>Suspend</span>
                </Button>
              )}
              
              {consultant.status !== 'banned' && (
                <Button 
                  size="sm" 
                  variant="danger"
                  onClick={() => handleAction('ban')}
                  className="flex items-center space-x-1"
                >
                  <Ban className="w-4 h-4" />
                  <span>Ban</span>
                </Button>
              )}
              
              <Button 
                size="sm" 
                variant="secondary"
                className="flex items-center space-x-1"
              >
                <DollarSign className="w-4 h-4" />
                <span>Payout Hold</span>
              </Button>
              
              <Button 
                size="sm" 
                variant="secondary"
                className="flex items-center space-x-1"
              >
                <UserCheck className="w-4 h-4" />
                <span>Assign Manager</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Modal */}
      <Modal
        isOpen={showActionModal}
        onClose={() => setShowActionModal(false)}
        title={`${actionType.charAt(0).toUpperCase() + actionType.slice(1)} Consultant`}
        size="md"
      >
        <div className="space-y-4">
          <p className="text-bp-body text-bp-black">
            You are about to {actionType} <strong>{consultant.name}</strong>. This action will be recorded in the audit log.
          </p>

          <Input
            label="Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={`Provide a reason for ${actionType}ing this consultant...`}
            required
          />

          {(['ban', 'suspend'].includes(actionType)) && (
            <Input
              label={`Type "${consultant.id}" to confirm`}
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.target.value)}
              placeholder={consultant.id}
              required
            />
          )}

          <ModalFooter>
            <Button variant="secondary" onClick={() => setShowActionModal(false)}>
              Cancel
            </Button>
            <Button 
              variant={['ban', 'suspend'].includes(actionType) ? 'danger' : 'primary'}
              onClick={executeAction}
            >
              {actionType.charAt(0).toUpperCase() + actionType.slice(1)}
            </Button>
          </ModalFooter>
        </div>
      </Modal>
    </>
  );
};