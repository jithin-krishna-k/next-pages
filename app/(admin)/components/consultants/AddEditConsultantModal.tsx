import React, { useState, useEffect } from 'react';
import { Modal, ModalFooter } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { X } from 'lucide-react';
import { Consultant } from '../../types';

interface AddEditConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (consultant: Partial<Consultant>) => void;
  consultant?: Consultant | null;
}

export const AddEditConsultantModal: React.FC<AddEditConsultantModalProps> = ({
  isOpen,
  onClose,
  onSave,
  consultant,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    hourlyRate: '',
    status: 'draft' as Consultant['status'],
    specializations: [] as string[],
    tags: [] as string[],
  });
  const [newSpecialization, setNewSpecialization] = useState('');
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (consultant) {
      setFormData({
        name: consultant.name,
        email: consultant.email,
        phone: consultant.phone || '',
        bio: consultant.bio || '',
        hourlyRate: consultant.hourlyRate?.toString() || '',
        status: consultant.status,
        specializations: [...consultant.specializations],
        tags: [...consultant.tags],
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        bio: '',
        hourlyRate: '',
        status: 'draft',
        specializations: [],
        tags: [],
      });
    }
  }, [consultant, isOpen]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSpecialization = () => {
    if (newSpecialization.trim() && !formData.specializations.includes(newSpecialization.trim())) {
      setFormData(prev => ({
        ...prev,
        specializations: [...prev.specializations, newSpecialization.trim()]
      }));
      setNewSpecialization('');
    }
  };

  const removeSpecialization = (index: number) => {
    setFormData(prev => ({
      ...prev,
      specializations: prev.specializations.filter((_, i) => i !== index)
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      return;
    }

    const consultantData: Partial<Consultant> = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || undefined,
      bio: formData.bio.trim() || undefined,
      hourlyRate: formData.hourlyRate ? parseFloat(formData.hourlyRate) : undefined,
      status: formData.status,
      specializations: formData.specializations,
      tags: formData.tags,
    };

    onSave(consultantData);
  };

  const statusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'pending_kyc', label: 'Pending KYC' },
    { value: 'under_review', label: 'Under Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'live', label: 'Live' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={consultant ? 'Edit Consultant' : 'Add New Consultant'}
      size="lg"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter consultant name"
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter email address"
            required
          />

          <Input
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="Enter phone number"
          />

          <Input
            label="Hourly Rate (₹)"
            type="number"
            value={formData.hourlyRate}
            onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
            placeholder="Enter hourly rate"
            min="0"
            step="10"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-bp-body font-medium text-bp-black">
            Initial Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleInputChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-bp-grey-200 rounded-lg bg-bp-white text-bp-body focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-bp-body font-medium text-bp-black mb-2">
            Bio
          </label>
          <textarea
            value={formData.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            placeholder="Enter consultant bio..."
            className="w-full h-24 px-3 py-2 border border-bp-grey-200 rounded-lg bg-bp-white text-bp-body focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30 resize-none"
          />
        </div>

        <div>
          <label className="block text-bp-body font-medium text-bp-black mb-2">
            Specializations
          </label>
          <div className="flex items-center space-x-2 mb-3">
            <Input
              value={newSpecialization}
              onChange={(e) => setNewSpecialization(e.target.value)}
              placeholder="Add specialization"
              onKeyPress={(e) => e.key === 'Enter' && addSpecialization()}
            />
            <Button
              type="button"
              size="sm"
              onClick={addSpecialization}
              disabled={!newSpecialization.trim()}
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.specializations.map((spec, index) => (
              <Badge
                key={index}
                variant="info"
                className="flex items-center space-x-1 cursor-pointer"
                onClick={() => removeSpecialization(index)}
              >
                <span>{spec}</span>
                <X className="w-3 h-3" />
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-bp-body font-medium text-bp-black mb-2">
            Tags
          </label>
          <div className="flex items-center space-x-2 mb-3">
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Add tag"
              onKeyPress={(e) => e.key === 'Enter' && addTag()}
            />
            <Button
              type="button"
              size="sm"
              onClick={addTag}
              disabled={!newTag.trim()}
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <Badge
                key={index}
                variant="neutral"
                className="flex items-center space-x-1 cursor-pointer"
                onClick={() => removeTag(index)}
              >
                <span>{tag}</span>
                <X className="w-3 h-3" />
              </Badge>
            ))}
          </div>
        </div>

        <ModalFooter>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            disabled={!formData.name.trim() || !formData.email.trim()}
          >
            {consultant ? 'Update Consultant' : 'Create Consultant'}
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
};