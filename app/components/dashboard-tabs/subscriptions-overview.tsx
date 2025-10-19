'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Plus, 
  Trash2, 
  CreditCard,
  Calendar,
  DollarSign,
  AlertCircle
} from 'lucide-react'

interface Subscription {
  id: string
  name: string
  amount: number
  frequency: 'monthly' | 'yearly' | 'weekly' | 'daily'
  nextPayment: string
  status: 'active' | 'overdue' | 'paused'
  category: string
  description?: string
}

const sampleSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    amount: 15.99,
    frequency: 'monthly',
    nextPayment: '2024-11-09',
    status: 'overdue',
    category: 'Entertainment',
    description: 'Streaming service'
  },
  {
    id: '2',
    name: 'Spotify',
    amount: 9.99,
    frequency: 'monthly',
    nextPayment: '2024-10-20',
    status: 'overdue',
    category: 'Entertainment',
    description: 'Music streaming'
  },
  {
    id: '3',
    name: 'Adobe Creative Cloud',
    amount: 54.99,
    frequency: 'monthly',
    nextPayment: '2024-10-15',
    status: 'overdue',
    category: 'Software',
    description: 'Creative software suite'
  },
  {
    id: '4',
    name: 'Microsoft 365',
    amount: 6.99,
    frequency: 'monthly',
    nextPayment: '2024-11-01',
    status: 'active',
    category: 'Software',
    description: 'Office productivity suite'
  },
  {
    id: '5',
    name: 'Gym Membership',
    amount: 29.99,
    frequency: 'monthly',
    nextPayment: '2024-11-05',
    status: 'active',
    category: 'Health & Fitness',
    description: 'Monthly gym access'
  }
]

const frequencyLabels = {
  monthly: 'monthly',
  yearly: 'yearly',
  weekly: 'weekly',
  daily: 'daily'
}

const statusColors = {
  active: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
  paused: 'bg-yellow-100 text-yellow-800'
}

const SubscriptionsOverview = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(sampleSubscriptions)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newSubscription, setNewSubscription] = useState({
    name: '',
    amount: '',
    frequency: 'monthly' as 'monthly' | 'yearly' | 'weekly' | 'daily',
    nextPayment: '',
    category: 'Entertainment',
    description: ''
  })

  const handleAddSubscription = () => {
    if (newSubscription.name.trim() && newSubscription.amount && newSubscription.nextPayment) {
      const subscription: Subscription = {
        id: Date.now().toString(),
        name: newSubscription.name,
        amount: parseFloat(newSubscription.amount),
        frequency: newSubscription.frequency,
        nextPayment: newSubscription.nextPayment,
        status: 'active',
        category: newSubscription.category,
        description: newSubscription.description
      }
      setSubscriptions([...subscriptions, subscription])
      setNewSubscription({
        name: '',
        amount: '',
        frequency: 'monthly',
        nextPayment: '',
        category: 'Entertainment',
        description: ''
      })
      setIsAddModalOpen(false)
    }
  }

  const handleDeleteSubscription = (id: string) => {
    setSubscriptions(subscriptions.filter(sub => sub.id !== id))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getStatusText = (subscription: Subscription) => {
    const today = new Date()
    const nextPayment = new Date(subscription.nextPayment)
    const isOverdue = nextPayment < today
    
    if (isOverdue) {
      return `Next: ${formatDate(subscription.nextPayment)} (Overdue)`
    } else {
      return `Next: ${formatDate(subscription.nextPayment)}`
    }
  }

  const getStatusColor = (subscription: Subscription) => {
    const today = new Date()
    const nextPayment = new Date(subscription.nextPayment)
    const isOverdue = nextPayment < today
    
    return isOverdue ? 'text-gray-400' : 'text-gray-600'
  }

  // Calculate totals
  const monthlyTotal = subscriptions
    .filter(sub => sub.frequency === 'monthly')
    .reduce((sum, sub) => sum + sub.amount, 0)

  const yearlyTotal = subscriptions
    .filter(sub => sub.frequency === 'yearly')
    .reduce((sum, sub) => sum + sub.amount, 0)

  const monthlyFromYearly = subscriptions
    .filter(sub => sub.frequency === 'yearly')
    .reduce((sum, sub) => sum + (sub.amount / 12), 0)

  const totalMonthly = monthlyTotal + monthlyFromYearly
  const totalYearly = yearlyTotal + (monthlyTotal * 12)

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Subscriptions</h2>
          <p className="text-gray-600 mt-1">Track and manage your recurring payments</p>
        </div>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Subscription
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[450px] sm:max-w-[500px] bg-white">
            <DialogHeader>
              <DialogTitle>Add New Subscription</DialogTitle>
              <DialogDescription>
                Track a new recurring payment or subscription.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Subscription Name */}
              <div className="space-y-2">
                <Label htmlFor="subscriptionName">Service Name</Label>
                <Input
                  id="subscriptionName"
                  placeholder="e.g., Netflix"
                  value={newSubscription.name}
                  onChange={(e) => setNewSubscription({ ...newSubscription, name: e.target.value })}
                  className="bg-white"
                />
              </div>

              {/* Amount and Frequency */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newSubscription.amount}
                    onChange={(e) => setNewSubscription({ ...newSubscription, amount: e.target.value })}
                    className="bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={newSubscription.frequency} onValueChange={(value: 'monthly' | 'yearly' | 'weekly' | 'daily') => setNewSubscription({ ...newSubscription, frequency: value })}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Next Payment Date */}
   {/* Next Payment Date */}
<div className="space-y-2">
  <Label htmlFor="nextPayment">Next Payment Date</Label>
  <div className="relative">
    <Input
      id="nextPayment"
      type="date"
      value={newSubscription.nextPayment}
      onChange={(e) =>
        setNewSubscription({ ...newSubscription, nextPayment: e.target.value })
      }
      className="bg-white pr-10 text-gray-700 appearance-none focus-visible:ring-1 focus-visible:ring-blue-500 
                 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute 
                 [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
    />
    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
      <Calendar className="w-5 h-5 text-gray-400" />
    </div>
  </div>
</div>



              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={newSubscription.category} onValueChange={(value) => setNewSubscription({ ...newSubscription, category: value })}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="Entertainment">Entertainment</SelectItem>
                    <SelectItem value="Software">Software</SelectItem>
                    <SelectItem value="Health & Fitness">Health & Fitness</SelectItem>
                    <SelectItem value="Utilities">Utilities</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="e.g., Streaming service"
                  value={newSubscription.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewSubscription({ ...newSubscription, description: e.target.value })}
                  className="bg-white min-h-[80px] h-[70px] max-h-[120px]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddSubscription} className="bg-blue-600 hover:bg-blue-700 text-white">
                Add Subscription
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Total</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalMonthly)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Yearly Total</p>
                <p className="text-2xl font-bold text-purple-600">{formatCurrency(totalYearly)}</p>
              </div>
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscriptions List */}
      <div className="space-y-3">
        {subscriptions.map((subscription) => (
          <Card key={subscription.id} className="relative group hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {/* Icon */}
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CreditCard className="h-5 w-5 text-gray-600" />
                  </div>
                  
                  {/* Subscription Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">{subscription.name}</h3>
                      <Badge 
                        variant="secondary" 
                        className="text-xs font-normal bg-gray-100 text-gray-700"
                      >
                        {frequencyLabels[subscription.frequency]}
                      </Badge>
                    </div>
                    <p className={`text-sm ${getStatusColor(subscription)}`}>
                      {getStatusText(subscription)}
                    </p>
                  </div>
                </div>
                
                {/* Amount and Delete */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {formatCurrency(subscription.amount)}
                    </p>
                    <p className="text-sm text-gray-500">
                      per {subscription.frequency === 'monthly' ? 'month' : subscription.frequency === 'yearly' ? 'year' : subscription.frequency}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteSubscription(subscription.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {subscriptions.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No subscriptions yet</h3>
          <p className="text-gray-500 mb-4">Track your recurring payments to better manage your budget</p>
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Subscription
          </Button>
        </div>
      )}
    </div>
  )
}

export default SubscriptionsOverview
