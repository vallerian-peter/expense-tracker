'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown,
  ChevronDown,
  FileText,
  Receipt,
  MoreVertical,
  CheckSquare,
  Square,
  Calendar
} from 'lucide-react'

// Sample transaction data
const sampleTransactions = [
  {
    id: 1,
    date: '10/12/2024',
    description: 'Grocery Shopping',
    category: 'Food & Dining',
    type: 'Expense',
    amount: -120.50,
    categoryColor: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    id: 2,
    date: '10/11/2024',
    description: 'Monthly Salary',
    category: 'Salary',
    type: 'Income',
    amount: 5000.00,
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 3,
    date: '10/10/2024',
    description: 'Gas Station',
    category: 'Transportation',
    type: 'Expense',
    amount: -45.00,
    categoryColor: 'bg-cyan-100 text-cyan-800 border-cyan-200'
  },
  {
    id: 4,
    date: '10/9/2024',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    type: 'Expense',
    amount: -15.99,
    categoryColor: 'bg-pink-100 text-pink-800 border-pink-200'
  },
  {
    id: 5,
    date: '10/8/2024',
    description: 'Electric Bill',
    category: 'Utilities',
    type: 'Expense',
    amount: -85.00,
    categoryColor: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  },
  {
    id: 6,
    date: '9/25/2024',
    description: 'Freelance Project',
    category: 'Salary',
    type: 'Income',
    amount: 1200.00,
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 7,
    date: '9/20/2024',
    description: 'Restaurant Dinner',
    category: 'Food & Dining',
    type: 'Expense',
    amount: -75.30,
    categoryColor: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    id: 8,
    date: '9/15/2024',
    description: 'New Headphones',
    category: 'Shopping',
    type: 'Expense',
    amount: -150.00,
    categoryColor: 'bg-purple-100 text-purple-800 border-purple-200'
  },
  {
    id: 9,
    date: '8/11/2024',
    description: 'Monthly Salary',
    category: 'Salary',
    type: 'Income',
    amount: 5000.00,
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 10,
    date: '8/5/2024',
    description: 'Doctor Appointment',
    category: 'Healthcare',
    type: 'Expense',
    amount: -120.00,
    categoryColor: 'bg-teal-100 text-teal-800 border-teal-200'
  },
  {
    id: 11,
    date: '8/1/2024',
    description: 'Gym Membership',
    category: 'Health & Fitness',
    type: 'Expense',
    amount: -50.00,
    categoryColor: 'bg-green-100 text-green-800 border-green-200'
  },
  {
    id: 12,
    date: '7/28/2024',
    description: 'Coffee Shop',
    category: 'Food & Dining',
    type: 'Expense',
    amount: -8.50,
    categoryColor: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    id: 13,
    date: '7/25/2024',
    description: 'Uber Ride',
    category: 'Transportation',
    type: 'Expense',
    amount: -12.75,
    categoryColor: 'bg-cyan-100 text-cyan-800 border-cyan-200'
  },
  {
    id: 14,
    date: '7/20/2024',
    description: 'Spotify Premium',
    category: 'Entertainment',
    type: 'Expense',
    amount: -9.99,
    categoryColor: 'bg-pink-100 text-pink-800 border-pink-200'
  },
  {
    id: 15,
    date: '7/15/2024',
    description: 'Internet Bill',
    category: 'Utilities',
    type: 'Expense',
    amount: -65.00,
    categoryColor: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  },
  {
    id: 16,
    date: '7/10/2024',
    description: 'Freelance Writing',
    category: 'Salary',
    type: 'Income',
    amount: 800.00,
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 17,
    date: '7/5/2024',
    description: 'Grocery Store',
    category: 'Food & Dining',
    type: 'Expense',
    amount: -95.30,
    categoryColor: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    id: 18,
    date: '6/30/2024',
    description: 'Monthly Salary',
    category: 'Salary',
    type: 'Income',
    amount: 5000.00,
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 19,
    date: '6/25/2024',
    description: 'Movie Tickets',
    category: 'Entertainment',
    type: 'Expense',
    amount: -24.00,
    categoryColor: 'bg-pink-100 text-pink-800 border-pink-200'
  },
  {
    id: 20,
    date: '6/20/2024',
    description: 'Gas Station',
    category: 'Transportation',
    type: 'Expense',
    amount: -42.50,
    categoryColor: 'bg-cyan-100 text-cyan-800 border-cyan-200'
  }
]

const recentCategories = [
  { name: 'Salary', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: 'Food & Dining', color: 'bg-red-100 text-red-800 border-red-200' },
  { name: 'Transportation', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  { name: 'Entertainment', color: 'bg-pink-100 text-pink-800 border-pink-200' },
  { name: 'Utilities', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' }
]

const TransactionsOverview = () => {
  const [transactions] = useState(sampleTransactions)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedType, setSelectedType] = useState('All Types')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(25)
  const [bulkDeleteMode, setBulkDeleteMode] = useState(false)
  const [selectedTransactions, setSelectedTransactions] = useState<Set<number>>(new Set())
  
  // Add Transaction form state
  const [transactionType, setTransactionType] = useState('Expense')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food & Dining')
  const [date, setDate] = useState(new Date().toLocaleDateString('en-US'))

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All Categories' || transaction.category === selectedCategory
    const matchesType = selectedType === 'All Types' || transaction.type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  // Pagination logic
  const totalPages = Math.ceil(filteredTransactions.length / rowsPerPage)
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex)

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory, selectedType, rowsPerPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleRowsPerPageChange = (rows: number) => {
    setRowsPerPage(rows)
    setCurrentPage(1)
  }

  // Bulk delete functions
  const handleBulkDeleteToggle = () => {
    setBulkDeleteMode(!bulkDeleteMode)
    setSelectedTransactions(new Set())
  }

  const handleSelectTransaction = (transactionId: number) => {
    const newSelected = new Set(selectedTransactions)
    if (newSelected.has(transactionId)) {
      newSelected.delete(transactionId)
    } else {
      newSelected.add(transactionId)
    }
    setSelectedTransactions(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedTransactions.size === paginatedTransactions.length) {
      setSelectedTransactions(new Set())
    } else {
      setSelectedTransactions(new Set(paginatedTransactions.map(t => t.id)))
    }
  }

  const handleBulkDelete = () => {
    // In a real app, you would make an API call here
    console.log('Deleting transactions:', Array.from(selectedTransactions))
    setSelectedTransactions(new Set())
    setBulkDeleteMode(false)
  }

  // Add Transaction form handlers
  const handleAddTransaction = () => {
    // In a real app, you would make an API call here
    console.log('Adding transaction:', {
      type: transactionType,
      description,
      amount: parseFloat(amount),
      category,
      date
    })
    
    // Reset form
    setTransactionType('Expense')
    setDescription('')
    setAmount('')
    setCategory('Food & Dining')
    setDate(new Date().toLocaleDateString('en-US'))
  }

  // Add Transaction Modal Component
  const AddTransactionModal = () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="h-4 w-4 mr-2" />
          Add Transaction
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[410px] sm:max-w-[425px] md:max-w-[600px] bg-white">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
          <DialogDescription>
            Record a new income or expense transaction.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {/* Type Field */}
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select value={transactionType} onValueChange={setTransactionType}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="Income">Income</SelectItem>
                <SelectItem value="Expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount Field */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-white"
            />
          </div>

          {/* Category Field */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="Food & Dining">Food & Dining</SelectItem>
                <SelectItem value="Transportation">Transportation</SelectItem>
                <SelectItem value="Shopping">Shopping</SelectItem>
                <SelectItem value="Entertainment">Entertainment</SelectItem>
                <SelectItem value="Bills & Utilities">Bills & Utilities</SelectItem>
                <SelectItem value="Healthcare">Healthcare</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
                <SelectItem value="Travel">Travel</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Field */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <div className="relative">
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-white pr-10 text-gray-700 appearance-none focus-visible:ring-1 focus-visible:ring-blue-500 
                           [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute 
                           [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
              />
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Description Field - Moved to last position */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="e.g., Grocery shopping"
              value={description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
              className="bg-white min-h-[80px] h-[70px] max-h-[120px]"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => {
            setTransactionType('Expense')
            setDescription('')
            setAmount('')
            setCategory('Food & Dining')
            setDate(new Date().toLocaleDateString('en-US'))
          }}>
            Cancel
          </Button>
          <Button onClick={handleAddTransaction} className="bg-blue-600 hover:bg-blue-700 text-white">
            Add Transaction
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )

  // Empty state components
  const EmptyTransactionsState = () => (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center justify-center py-16 px-6">
        <div className="bg-gray-100 rounded-full p-4 mb-4">
          <Receipt className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No transactions yet</h3>
        <p className="text-gray-500 text-center mb-6 max-w-md">
          Start tracking your finances by adding your first transaction. 
          You can record income, expenses, and categorize them for better insights.
        </p>
        <AddTransactionModal />
      </CardContent>
    </Card>
  )

  const EmptySearchState = () => (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center justify-center py-16 px-6">
        <div className="bg-gray-100 rounded-full p-4 mb-4">
          <Search className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No transactions found</h3>
        <p className="text-gray-500 text-center mb-6 max-w-md">
          We couldn't find any transactions matching your search criteria. 
          Try adjusting your filters or search terms to see more results.
        </p>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('All Categories')
              setSelectedType('All Types')
            }}
          >
            Clear Filters
          </Button>
          <AddTransactionModal />
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Transactions</h2>
          <p className="text-gray-600 mt-1">View and manage all your income and expenses</p>
        </div>
        <AddTransactionModal />
      </div>

      {/* Filters and Search */}
      <div className="space-y-4">
        {/* Recent Categories */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Recent categories:</label>
          <div className="flex flex-wrap gap-2">
            {recentCategories.map((category, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className={`${category.color} hover:opacity-80 font-normal`}
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* More Options Dropdown - Aligned with search on small screens */}
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-10 w-10 p-0 flex-shrink-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem onClick={handleBulkDeleteToggle}>
                  {bulkDeleteMode ? 'Exit Bulk Delete' : 'Bulk Delete'}
                </DropdownMenuItem>
                
                {/* Categories Submenu */}
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="bg-white">
                    Categories
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-white">
                    <DropdownMenuItem onClick={() => setSelectedCategory('All Categories')}>
                      All Categories
                    </DropdownMenuItem>
                    {Array.from(new Set(transactions.map(t => t.category))).map(category => (
                      <DropdownMenuItem key={category} onClick={() => setSelectedCategory(category)}>
                        {category}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>

                {/* Types Submenu */}
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="bg-white">
                    Types
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-white">
                    <DropdownMenuItem onClick={() => setSelectedType('All Types')}>
                      All Types
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedType('Income')}>
                      Income
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedType('Expense')}>
                      Expense
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
          </div>
          
          {/* Desktop-only Category and Type Filters */}
          <div className="hidden lg:flex gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-auto">
                  <Filter className="h-4 w-4 mr-2" />
                  {selectedCategory}
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem onClick={() => setSelectedCategory('All Categories')}>
                  All Categories
                </DropdownMenuItem>
                {Array.from(new Set(transactions.map(t => t.category))).map(category => (
                  <DropdownMenuItem key={category} onClick={() => setSelectedCategory(category)}>
                    {category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-auto">
                  {selectedType}
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem onClick={() => setSelectedType('All Types')}>
                  All Types
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedType('Income')}>
                  Income
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedType('Expense')}>
                  Expense
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Bulk Delete Actions - Show when items are selected */}
      {bulkDeleteMode && selectedTransactions.size > 0 && (
        <div className="flex items-center justify-between bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-red-700">
              {selectedTransactions.size} transaction{selectedTransactions.size > 1 ? 's' : ''} selected
            </span>
          </div>
          <Button 
            variant="destructive" 
            size="sm"
            onClick={handleBulkDelete}
            className="bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Selected
          </Button>
        </div>
      )}

      {/* Transactions Table or Empty States */}
      {transactions.length === 0 ? (
        <EmptyTransactionsState />
      ) : filteredTransactions.length === 0 ? (
        <EmptySearchState />
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {bulkDeleteMode && (
                      <TableHead className="w-[50px] font-bold">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleSelectAll}
                          className="p-0 h-auto"
                        >
                          {selectedTransactions.size === paginatedTransactions.length ? (
                            <CheckSquare className="h-4 w-4" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                    )}
                    <TableHead className="w-[100px] font-bold">Date</TableHead>
                    <TableHead className="font-bold">Description</TableHead>
                    <TableHead className="font-bold">Category</TableHead>
                    <TableHead className="font-bold">Type</TableHead>
                    <TableHead className="text-right font-bold">Amount</TableHead>
                    <TableHead className="w-[50px] font-bold"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      {bulkDeleteMode && (
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSelectTransaction(transaction.id)}
                            className="p-0 h-auto"
                          >
                            {selectedTransactions.has(transaction.id) ? (
                              <CheckSquare className="h-4 w-4 text-blue-600" />
                            ) : (
                              <Square className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </TableCell>
                      )}
                      <TableCell className="font-medium">{transaction.date}</TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`${transaction.categoryColor} font-normal`}>
                          {transaction.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {transaction.type === 'Income' ? (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          )}
                          <span className={transaction.type === 'Income' ? 'text-green-600' : 'text-red-600'}>
                            {transaction.type}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                          {transaction.amount > 0 ? '+' : ''}{formatAmount(transaction.amount)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
        </CardContent>
    </Card>
      )}

      {/* Rows per page selector and pagination - Only show when there are transactions */}
      {transactions.length > 0 && filteredTransactions.length > 0 && (
        <>
          {/* Rows per page selector - Always visible when there are transactions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Rows per page selector */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-700 whitespace-nowrap">Rows per page:</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex-shrink-0">
                    {rowsPerPage}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white">
                  <DropdownMenuItem onClick={() => handleRowsPerPageChange(10)}>
                    10
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleRowsPerPageChange(25)}>
                    25
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleRowsPerPageChange(50)}>
                    50
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleRowsPerPageChange(100)}>
                    100
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Transaction count info */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 text-center sm:text-left">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredTransactions.length)} of {filteredTransactions.length} transactions
              </span>
            </div>
          </div>
        </>
      )}

      {/* Pagination Controls - Only show when needed */}
      {filteredTransactions.length > rowsPerPage && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex-shrink-0"
            >
              Previous
            </Button>
            
            <div className="flex items-center gap-1 flex-wrap justify-center">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className={`flex-shrink-0 ${currentPage === page ? "bg-blue-600 text-white" : ""}`}
                >
                  {page}
                </Button>
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex-shrink-0"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TransactionsOverview