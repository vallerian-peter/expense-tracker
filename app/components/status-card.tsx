'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'

interface StatusCardProps {
  title: string
  amount: number
  type: 'income' | 'expense' | 'balance'
  className?: string
}

const StatusCard: React.FC<StatusCardProps> = ({ 
  title, 
  amount, 
  type, 
  className = '' 
}) => {
  // Format number with thousands separator
  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  // Get icon and colors based on type
  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'income':
        return {
          icon: TrendingUp,
          iconColor: 'text-green-600',
          iconBg: 'bg-green-100',
          amountColor: 'text-green-600'
        }
      case 'expense':
        return {
          icon: TrendingDown,
          iconColor: 'text-red-600',
          iconBg: 'bg-red-100',
          amountColor: 'text-red-600'
        }
      case 'balance':
        return {
          icon: DollarSign,
          iconColor: 'text-blue-600',
          iconBg: 'bg-blue-100',
          amountColor: 'text-blue-600'
        }
      default:
        return {
          icon: DollarSign,
          iconColor: 'text-gray-600',
          iconBg: 'bg-gray-100',
          amountColor: 'text-gray-600'
        }
    }
  }

  const config = getTypeConfig(type)
  const IconComponent = config.icon

  return (
    <Card className={`bg-white shadow-sm border border-gray-200 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-600 mb-1">{title}</p>
            <p className={`text-xl font-bold ${config.amountColor}`}>
              {formatAmount(amount)}
            </p>
          </div>
          <div className={`p-2 rounded-md ${config.iconBg}`}>
            <IconComponent className={`h-4 w-4 ${config.iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default StatusCard
