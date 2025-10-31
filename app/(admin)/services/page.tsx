"use client"

import React, { useState } from 'react';
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, FileText, Download, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { Modal, ModalFooter } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { mockServices, mockServiceCategories } from '../data/mockData';
import { Service, ServiceCategory } from '../types';
import { formatDate, formatCurrency } from '../utils/format';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [categories, setCategories] = useState<ServiceCategory[]>(mockServiceCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState<'services' | 'categories'>('services');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'request_modifications'>('approve');
  const [reason, setReason] = useState('');

  // Category management
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null);
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    description: '',
  });

  const { addToast } = useToast();

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.consultant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleServiceAction = (service: Service, action: 'approve' | 'reject' | 'request_modifications') => {
    setSelectedService(service);
    setActionType(action);
    setShowActionModal(true);
    setReason('');
  };

  const executeAction = () => {
    if (!selectedService) return;

    if ((actionType === 'reject' || actionType === 'request_modifications') && !reason.trim()) {
      addToast({
        type: 'error',
        title: 'Reason required',
        description: 'Please provide a reason for this action',
      });
      return;
    }

    let newStatus: Service['status'];
    switch (actionType) {
      case 'approve':
        newStatus = 'approved';
        break;
      case 'reject':
        newStatus = 'rejected';
        break;
      case 'request_modifications':
        newStatus = 'pending';
        break;
      default:
        return;
    }

    setServices(prev =>
      prev.map(service =>
        service.id === selectedService.id
          ? {
            ...service,
            status: newStatus,
            changeHistory: [
              ...service.changeHistory,
              {
                action: actionType,
                timestamp: new Date().toISOString(),
                actor: 'Sarah Johnson',
                reason: reason || undefined,
              }
            ]
          }
          : service
      )
    );

    addToast({
      type: 'success',
      title: `Service ${actionType === 'request_modifications' ? 'sent for modifications' : actionType + 'd'}`,
      description: `${selectedService.title} has been processed successfully`,
    });

    setShowActionModal(false);
    setSelectedService(null);
  };

  // Category management functions
  const handleCreateCategory = () => {
    setEditingCategory(null);
    setCategoryFormData({ name: '', description: '' });
    setShowCategoryModal(true);
  };

  const handleEditCategory = (category: ServiceCategory) => {
    setEditingCategory(category);
    setCategoryFormData({
      name: category.name,
      description: category.description,
    });
    setShowCategoryModal(true);
  };

  const handleSaveCategory = () => {
    if (!categoryFormData.name.trim() || !categoryFormData.description.trim()) {
      addToast({
        type: 'error',
        title: 'Required fields missing',
        description: 'Please fill in all required fields',
      });
      return;
    }

    if (editingCategory) {
      setCategories(prev =>
        prev.map(category =>
          category.id === editingCategory.id
            ? { ...category, ...categoryFormData }
            : category
        )
      );

      addToast({
        type: 'success',
        title: 'Category updated',
        description: `${categoryFormData.name} has been updated successfully`,
      });
    } else {
      const newCategory: ServiceCategory = {
        id: Math.random().toString(36).substr(2, 9),
        ...categoryFormData,
        consultantCount: 0,
        serviceCount: 0,
        isActive: true,
      };

      setCategories(prev => [...prev, newCategory]);

      addToast({
        type: 'success',
        title: 'Category created',
        description: `${categoryFormData.name} has been created successfully`,
      });
    }

    setShowCategoryModal(false);
  };

  const toggleCategoryStatus = (categoryId: string) => {
    setCategories(prev =>
      prev.map(category =>
        category.id === categoryId
          ? { ...category, isActive: !category.isActive }
          : category
      )
    );

    addToast({
      type: 'success',
      title: 'Category updated',
      description: 'Category status has been updated',
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      'pending': { variant: 'pending', label: 'Pending' },
      'approved': { variant: 'approved', label: 'Approved' },
      'rejected': { variant: 'rejected', label: 'Rejected' },
      'active': { variant: 'success', label: 'Active' },
      'inactive': { variant: 'neutral', label: 'Inactive' },
    };
    const config = variants[status] || { variant: 'neutral', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const tabs = [
    { id: 'services', label: 'Services', icon: FileText },
    { id: 'categories', label: 'Categories', icon: Filter },
  ];

  return (
    <div className="m-10 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
        <div className="flex-1">
          <h1 className="text-xl sm:text-bp-h1 font-bold text-bp-black">Services Management</h1>
          <p className="text-sm sm:text-bp-body text-bp-grey-500 mt-2">
            Manage service categories and review consultant submissions
          </p>
        </div>
        <Button
          onClick={activeTab === 'categories' ? handleCreateCategory : () => { }}
          className="flex items-center justify-center space-x-2 w-full sm:w-auto flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden md:inline">{activeTab === 'categories' ? 'Add Category' : 'Create Service'}</span>
          <span className="md:hidden">{activeTab === 'categories' ? 'Add' : 'Create'}</span>
        </Button>
      </div>

      {/* Tabs */}
      <Card>
        <CardHeader className="px-6 py-0 pb-2">
          <div className="flex p-4 space-x-1 border-b border-bp-grey-200 overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'primary' : 'ghost'}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 rounded-b-none border-b-2 whitespace-nowrap px-4 py-3 ${activeTab === tab.id
                    ? 'border-bp-yellow bg-bp-yellow bg-opacity-10'
                    : 'border-transparent hover:border-bp-grey-200'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm sm:text-bp-body">{tab.label}</span>
                </Button>
              );
            })}
          </div>
        </CardHeader>
      </Card>

      {/* Filters */}
      {activeTab === 'services' && (
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <div className="relative flex-1 w-full sm:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-bp-grey-500 z-10" />
                <Input
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 h-10 border border-bp-grey-200 rounded-lg bg-bp-white text-sm sm:text-bp-body focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              <Button variant="secondary" className="flex items-center justify-center space-x-2 w-full sm:w-auto h-10">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">More Filters</span>
                <span className="sm:hidden">Filters</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Content */}
      {activeTab === 'services' && (
        <>
          {/* Results */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs sm:text-bp-small text-bp-grey-500">
              Showing {filteredServices.length} of {services.length} services
            </div>
          </div>

          {/* Services Table - Desktop */}
          <Card className="hidden lg:block">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-6 py-4">Service</TableHead>
                    <TableHead className="px-6 py-4">Consultant</TableHead>
                    <TableHead className="px-6 py-4">Category</TableHead>
                    <TableHead className="px-6 py-4">Price</TableHead>
                    <TableHead className="px-6 py-4">Status</TableHead>
                    <TableHead className="px-6 py-4">Submitted</TableHead>
                    <TableHead className="px-6 py-4">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredServices.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-medium text-bp-black">{service.title}</p>
                          <p className="text-bp-small text-bp-grey-500 line-clamp-2">
                            {service.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <p className="text-bp-body text-bp-black">{service.consultant}</p>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="neutral">{service.category}</Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <p className="font-medium text-bp-black">{formatCurrency(service.price)}</p>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        {getStatusBadge(service.status)}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-bp-grey-500">
                        {formatDate(service.submittedAt)}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedService(service)}
                            className="flex items-center space-x-1"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View</span>
                          </Button>
                          {service.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleServiceAction(service, 'approve')}
                                className="flex items-center space-x-1"
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span>Approve</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => handleServiceAction(service, 'request_modifications')}
                                className="flex items-center space-x-1"
                              >
                                <Edit className="w-4 h-4" />
                                <span>Request Changes</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="danger"
                                onClick={() => handleServiceAction(service, 'reject')}
                                className="flex items-center space-x-1"
                              >
                                <XCircle className="w-4 h-4" />
                                <span>Reject</span>
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Services Cards - Mobile/Tablet */}
          <div className="lg:hidden space-y-4">
            {filteredServices.map((service) => (
              <Card key={service.id}>
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-bp-black text-base mb-1">{service.title}</h3>
                      <p className="text-xs sm:text-bp-small text-bp-grey-500 line-clamp-2 mb-2">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant="neutral">{service.category}</Badge>
                        {getStatusBadge(service.status)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-bp-grey-200">
                    <div>
                      <p className="text-xs text-bp-grey-500 mb-1">Consultant</p>
                      <p className="text-sm text-bp-black">{service.consultant}</p>
                    </div>
                    <div>
                      <p className="text-xs text-bp-grey-500 mb-1">Price</p>
                      <p className="text-sm font-medium text-bp-black">{formatCurrency(service.price)}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-bp-grey-500 mb-1">Submitted</p>
                      <p className="text-sm text-bp-black">{formatDate(service.submittedAt)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-bp-grey-200">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedService(service)}
                      className="flex items-center space-x-1"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="text-xs sm:text-sm">View</span>
                    </Button>
                    {service.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleServiceAction(service, 'approve')}
                          className="flex items-center space-x-1"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span className="hidden sm:inline text-xs sm:text-sm">Approve</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleServiceAction(service, 'request_modifications')}
                          className="flex items-center space-x-1"
                        >
                          <Edit className="w-4 h-4" />
                          <span className="hidden sm:inline text-xs sm:text-sm">Request Changes</span>
                          <span className="sm:hidden text-xs">Change</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleServiceAction(service, 'reject')}
                          className="flex items-center space-x-1"
                        >
                          <XCircle className="w-4 h-4" />
                          <span className="hidden sm:inline text-xs sm:text-sm">Reject</span>
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {activeTab === 'categories' && (
        <>
          {/* Categories Table - Desktop */}
          <Card className="hidden lg:block">
            <CardHeader>
              <h3 className="text-bp-h3 font-semibold text-bp-black">Service Categories</h3>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-6 py-4">Category</TableHead>
                    <TableHead className="px-6 py-4">Consultants</TableHead>
                    <TableHead className="px-6 py-4">Services</TableHead>
                    <TableHead className="px-6 py-4">Status</TableHead>
                    <TableHead className="px-6 py-4">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-medium text-bp-black">{category.name}</p>
                          <p className="text-bp-small text-bp-grey-500">{category.description}</p>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="neutral">{category.consultantCount} consultants</Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="neutral">{category.serviceCount} services</Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        {category.isActive ? (
                          <Badge variant="success">Active</Badge>
                        ) : (
                          <Badge variant="neutral">Inactive</Badge>
                        )}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEditCategory(category)}
                            className="flex items-center space-x-1"
                          >
                            <Edit className="w-4 h-4" />
                            <span>Edit</span>
                          </Button>
                          <Button
                            size="sm"
                            variant={category.isActive ? 'secondary' : 'primary'}
                            onClick={() => toggleCategoryStatus(category.id)}
                          >
                            {category.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Categories Cards - Mobile/Tablet */}
          <div className="lg:hidden space-y-4">
            <Card>
              <CardHeader>
                <h3 className="text-lg sm:text-bp-h3 font-semibold text-bp-black">Service Categories</h3>
              </CardHeader>
            </Card>
            {categories.map((category) => (
              <Card key={category.id}>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <h3 className="font-medium text-bp-black text-base mb-1">{category.name}</h3>
                    <p className="text-xs sm:text-bp-small text-bp-grey-500 mb-3">{category.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-bp-grey-200">
                    <div>
                      <p className="text-xs text-bp-grey-500 mb-1">Consultants</p>
                      <Badge variant="neutral">{category.consultantCount} consultants</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-bp-grey-500 mb-1">Services</p>
                      <Badge variant="neutral">{category.serviceCount} services</Badge>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-bp-grey-500 mb-1">Status</p>
                      {category.isActive ? (
                        <Badge variant="success">Active</Badge>
                      ) : (
                        <Badge variant="neutral">Inactive</Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-bp-grey-200">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEditCategory(category)}
                      className="flex items-center space-x-1"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="text-xs sm:text-sm">Edit</span>
                    </Button>
                    <Button
                      size="sm"
                      variant={category.isActive ? 'secondary' : 'primary'}
                      onClick={() => toggleCategoryStatus(category.id)}
                      className="flex-1 sm:flex-initial"
                    >
                      <span className="text-xs sm:text-sm">{category.isActive ? 'Deactivate' : 'Activate'}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Category Modal */}
      <Modal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        title={editingCategory ? 'Edit Category' : 'Create New Category'}
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Category Name"
            value={categoryFormData.name}
            onChange={(e) => setCategoryFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Enter category name"
            required
          />

          <div className="space-y-1">
            <label className="block text-bp-body font-medium text-bp-black">
              Description
            </label>
            <textarea
              value={categoryFormData.description}
              onChange={(e) => setCategoryFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter category description"
              className="w-full h-24 px-3 py-2 border border-bp-grey-200 rounded-lg bg-bp-white text-bp-body focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30 resize-none"
              required
            />
          </div>

          <ModalFooter>
            <Button variant="secondary" onClick={() => setShowCategoryModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveCategory}>
              {editingCategory ? 'Update Category' : 'Create Category'}
            </Button>
          </ModalFooter>
        </div>
      </Modal>

      {/* Service Details Modal */}
      {selectedService && !showActionModal && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedService(null)}
          title="Service Details"
          size="lg"
        >
          <div className="space-y-6">
            <div>
              <h3 className="text-bp-h3 font-semibold text-bp-black mb-2">
                {selectedService.title}
              </h3>
              <p className="text-bp-body text-bp-grey-500 mb-4">
                by {selectedService.consultant} • {formatCurrency(selectedService.price)}
              </p>
              {getStatusBadge(selectedService.status)}
            </div>

            <div>
              <h4 className="text-bp-body font-semibold text-bp-black mb-2">Description</h4>
              <p className="text-bp-body text-bp-grey-500">{selectedService.description}</p>
            </div>

            <div>
              <h4 className="text-bp-body font-semibold text-bp-black mb-2">Category</h4>
              <Badge variant="neutral">{selectedService.category}</Badge>
            </div>

            {selectedService.attachments.length > 0 && (
              <div>
                <h4 className="text-bp-body font-semibold text-bp-black mb-2">Attachments</h4>
                <div className="space-y-2">
                  {selectedService.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-bp-grey-100 rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-bp-grey-500" />
                        <span className="text-bp-small text-bp-black">{attachment}</span>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 className="text-bp-body font-semibold text-bp-black mb-2">Change History</h4>
              <div className="space-y-2">
                {selectedService.changeHistory.map((change, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-bp-grey-100 rounded">
                    <Clock className="w-4 h-4 text-bp-grey-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-bp-small text-bp-black">
                        <strong>{change.actor}</strong> {change.action} this service
                      </p>
                      {change.reason && (
                        <p className="text-bp-small text-bp-grey-500 mt-1">
                          Reason: {change.reason}
                        </p>
                      )}
                      <p className="text-bp-small text-bp-grey-500 mt-1">
                        {formatDate(change.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ModalFooter>
              <Button variant="secondary" onClick={() => setSelectedService(null)}>
                Close
              </Button>
              {selectedService.status === 'pending' && (
                <>
                  <Button
                    variant="secondary"
                    onClick={() => handleServiceAction(selectedService, 'request_modifications')}
                  >
                    Request Changes
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleServiceAction(selectedService, 'reject')}
                  >
                    Reject
                  </Button>
                  <Button onClick={() => handleServiceAction(selectedService, 'approve')}>
                    Approve
                  </Button>
                </>
              )}
            </ModalFooter>
          </div>
        </Modal>
      )}

      {/* Action Modal */}
      {showActionModal && selectedService && (
        <Modal
          isOpen={true}
          onClose={() => setShowActionModal(false)}
          title={`${actionType === 'request_modifications' ? 'Request Modifications' : actionType.charAt(0).toUpperCase() + actionType.slice(1)} Service`}
          size="md"
        >
          <div className="space-y-4">
            <p className="text-bp-body text-bp-black">
              You are about to {actionType === 'request_modifications' ? 'request modifications for' : actionType} <strong>{selectedService.title}</strong> by {selectedService.consultant}.
            </p>

            {(actionType === 'reject' || actionType === 'request_modifications') && (
              <Input
                label="Reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={`Provide a reason for ${actionType === 'request_modifications' ? 'requesting modifications' : 'rejecting'} this service...`}
                required
              />
            )}

            <ModalFooter>
              <Button variant="secondary" onClick={() => setShowActionModal(false)}>
                Cancel
              </Button>
              <Button
                variant={actionType === 'reject' ? 'danger' : actionType === 'request_modifications' ? 'secondary' : 'primary'}
                onClick={executeAction}
              >
                {actionType === 'request_modifications' ? 'Request Changes' : actionType.charAt(0).toUpperCase() + actionType.slice(1)}
              </Button>
            </ModalFooter>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Services;