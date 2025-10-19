import React from 'react'
import StatusCard from '../status-card'
import { IncomeExpenseChart } from '../income-expense-chart'
import { ExpensesCategoryChart } from '../expenses-category-chart'
import { FinancialTrendChart } from '../financial-trend-chart'
import { sampleIncomeExpenseData, sampleExpensesCategoryData, sampleFinancialTrendData } from '../../data/sample-chart-data'

const FinancialOverview = () => {
  return (
    <>
     <div className="space-y-6">
        <h2 className="text-2xl font-bold mb-4">Financial Overview</h2>
        
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatusCard
            title="Total Income"
            amount={11200.00}
            type="income"
        />
        <StatusCard
            title="Total Expenses"
            amount={611.79}
            type="expense"
        />
        <StatusCard
            title="Balance"
            amount={10588.21}
            type="balance"
        />
        </div>
        
        {/* Charts Section - Side by Side with Increased Width */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <IncomeExpenseChart 
            data={sampleIncomeExpenseData}
            title="Income vs Expenses"
            description="Monthly financial trends"
          />
          <ExpensesCategoryChart 
            data={sampleExpensesCategoryData}
            title="Expenses by Category"
            description="Monthly expense breakdown"
          />
        </div>
        
        {/* Financial Trend Chart - Full Width at Bottom */}
        <div className="w-full">
          <FinancialTrendChart 
            data={sampleFinancialTrendData}
            title="Financial Trend"
            description="Monthly income and expense trends over the last 12 months"
          />
        </div>
    </div>
    </>
  )
}

export default FinancialOverview