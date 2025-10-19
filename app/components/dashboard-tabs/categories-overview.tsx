'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ColorPicker } from "@/components/ui/color-picker"
import { 
  Plus, 
  Trash2, 
  Tag,
  Utensils, 
  ShoppingBag, 
  Lightbulb, 
  DollarSign, 
  Car, 
  Gamepad2, 
  Heart, 
  TrendingUp,
  Home,
  Briefcase,
  Plane,
  BookOpen,
  Music,
  Coffee,
  Gift,
  Wrench,
  Fuel,
  Dumbbell,
  Smartphone
} from 'lucide-react'

interface Category {
  id: string
  name: string
  type: 'Income' | 'Expense'
  icon: string
  color: string
}

const categoryIcons = {
  'Food & Dining': '🍔',
  'Shopping': '🛍️',
  'Utilities': '💡',
  'Salary': '💰',
  'Transportation': '🚗',
  'Entertainment': '🎮',
  'Healthcare': '🏥',
  'Investment': '📈',
  'Love/Dating': '👩‍❤️‍👨',
  'Work': '👨🏻‍💻',
  'Travel': '✈️',
  'Education': '📚',
  'Movies/Cinema': '🎞️',
  'Coffee': '☕️',
  'Gifts': '🎁',
  'Maintenance': '⚙️',
  'Gas': '⛽️',
  'Swimming & Enjoyment': '🏊🏻‍♀️',
  'Fitness': '🏋🏻',
  'Music': '🎶',
  'Tech': '💻'
}

const categoryColors = {
  'Food & Dining': 'bg-red-100 text-red-800',
  'Shopping': 'bg-purple-100 text-purple-800',
  'Utilities': 'bg-yellow-100 text-yellow-800',
  'Salary': 'bg-blue-100 text-blue-800',
  'Transportation': 'bg-blue-100 text-blue-800',
  'Entertainment': 'bg-pink-100 text-pink-800',
  'Healthcare': 'bg-green-100 text-green-800',
  'Investment': 'bg-purple-100 text-purple-800',
  'Love/Dating': 'bg-pink-100 text-pink-800',
  'Work': 'bg-orange-100 text-orange-800',
  'Travel': 'bg-cyan-100 text-cyan-800',
  'Education': 'bg-emerald-100 text-emerald-800',
  'Movies/Cinema': 'bg-violet-100 text-violet-800',
  'Coffee': 'bg-amber-100 text-amber-800',
  'Gifts': 'bg-rose-100 text-rose-800',
  'Maintenance': 'bg-slate-100 text-slate-800',
  'Gas': 'bg-orange-100 text-orange-800',
  'Swimming & Enjoyment': 'bg-blue-100 text-blue-800',
  'Fitness': 'bg-green-100 text-green-800',
  'Music': 'bg-purple-100 text-purple-800',
  'Tech': 'bg-gray-100 text-gray-800'
}

const sampleCategories: Category[] = [
  { id: '1', name: 'Food & Dining', type: 'Expense', icon: 'Food & Dining', color: 'red' },
  { id: '2', name: 'Shopping', type: 'Expense', icon: 'Shopping', color: 'purple' },
  { id: '3', name: 'Utilities', type: 'Expense', icon: 'Utilities', color: 'yellow' },
  { id: '4', name: 'Salary', type: 'Income', icon: 'Salary', color: 'blue' },
  { id: '5', name: 'Transportation', type: 'Expense', icon: 'Transportation', color: 'blue' },
  { id: '6', name: 'Entertainment', type: 'Expense', icon: 'Entertainment', color: 'pink' },
  { id: '7', name: 'Healthcare', type: 'Expense', icon: 'Healthcare', color: 'green' },
  { id: '8', name: 'Investment', type: 'Income', icon: 'Investment', color: 'purple' },
  { id: '9', name: 'Love/Dating', type: 'Expense', icon: 'Love/Dating', color: 'pink' },
  { id: '10', name: 'Movies/Cinema', type: 'Expense', icon: 'Movies/Cinema', color: 'violet' },
  { id: '11', name: 'Coffee', type: 'Expense', icon: 'Coffee', color: 'amber' },
  { id: '12', name: 'Gifts', type: 'Expense', icon: 'Gifts', color: 'rose' },
  { id: '13', name: 'Maintenance', type: 'Expense', icon: 'Maintenance', color: 'slate' },
  { id: '14', name: 'Swimming & Enjoyment', type: 'Expense', icon: 'Swimming & Enjoyment', color: 'blue' },
  { id: '15', name: 'Fitness', type: 'Expense', icon: 'Fitness', color: 'green' },
  { id: '16', name: 'Music', type: 'Expense', icon: 'Music', color: 'purple' },
  { id: '17', name: 'Tech', type: 'Expense', icon: 'Tech', color: 'gray' }
]

const CategoriesOverview = () => {
  const [categories, setCategories] = useState<Category[]>(sampleCategories)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newCategory, setNewCategory] = useState({
    name: '',
    type: 'Expense' as 'Income' | 'Expense',
    icon: 'Food & Dining',
    color: '#ef4444'
  })

  const handleAddCategory = () => {
    if (newCategory.name.trim()) {
      const category: Category = {
        id: Date.now().toString(),
        name: newCategory.name,
        type: newCategory.type,
        icon: newCategory.icon,
        color: newCategory.color
      }
      setCategories([...categories, category])
      setNewCategory({ name: '', type: 'Expense', icon: 'Food & Dining', color: '#ef4444' })
      setIsAddModalOpen(false)
    }
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  const getIconComponent = (iconName: string) => {
    const emojiIcon = categoryIcons[iconName as keyof typeof categoryIcons] || '🍔'
    return <span className="text-lg">{emojiIcon}</span>
  }

  const getColorClasses = (categoryName: string) => {
    return categoryColors[categoryName as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800'
  }

  const getBorderColorClasses = (categoryName: string) => {
    const borderColors = {
      'Food & Dining': 'border-red-300 text-red-700',
      'Shopping': 'border-purple-300 text-purple-700',
      'Utilities': 'border-yellow-300 text-yellow-700',
      'Salary': 'border-blue-300 text-blue-700',
      'Transportation': 'border-blue-300 text-blue-700',
      'Entertainment': 'border-pink-300 text-pink-700',
      'Healthcare': 'border-green-300 text-green-700',
      'Investment': 'border-purple-300 text-purple-700',
      'Love/Dating': 'border-pink-300 text-pink-700',
      'Work': 'border-orange-300 text-orange-700',
      'Travel': 'border-cyan-300 text-cyan-700',
      'Education': 'border-emerald-300 text-emerald-700',
      'Movies/Cinema': 'border-violet-300 text-violet-700',
      'Coffee': 'border-amber-300 text-amber-700',
      'Gifts': 'border-rose-300 text-rose-700',
      'Maintenance': 'border-slate-300 text-slate-700',
      'Gas': 'border-orange-300 text-orange-700',
      'Swimming & Enjoyment': 'border-blue-300 text-blue-700',
      'Fitness': 'border-green-300 text-green-700',
      'Music': 'border-purple-300 text-purple-700',
      'Tech': 'border-gray-300 text-gray-700'
    }
    return borderColors[categoryName as keyof typeof borderColors] || 'border-gray-300 text-gray-700'
  }


  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Categories</h2>
          <p className="text-gray-600 mt-1">Manage your expense and income categories</p>
        </div>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[450px] sm:max-w-670px] bg-white">
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>
                Create a new expense or income category.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Category Name */}
              <div className="space-y-2">
                <Label htmlFor="categoryName">Category Name</Label>
                <Input
                  id="categoryName"
                  placeholder="e.g., Groceries"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  className="bg-white"
                />
              </div>

              {/* Category Color */}
              <div className="space-y-2">
                <Label htmlFor="categoryColor">Color</Label>
                <div className="flex items-center gap-3">
                  <ColorPicker
                    value={newCategory.color}
                    onChange={(color: string) => setNewCategory({ ...newCategory, color })}
                    className="w-12 h-12 rounded-lg"
                  />
                  <div className="flex-1">
                    <Input
                      value={newCategory.color}
                      onChange={(e) => setNewCategory({ ...newCategory, color: e.target.value })}
                      placeholder="#ef4444"
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Category Icon */}
              <div className="space-y-2">
                <Label htmlFor="categoryIcon">Icon</Label>
                <Select value={newCategory.icon} onValueChange={(value) => setNewCategory({ ...newCategory, icon: value })}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent className="bg-white max-h-60 custom-scroll">
                    {Object.keys(categoryIcons).map(iconName => (
                      <SelectItem key={iconName} value={iconName}>
                        <div className="flex items-center gap-2">
                          {getIconComponent(iconName)}
                          {iconName}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCategory} className="bg-blue-600 hover:bg-blue-700 text-white">
                Add Category
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Card key={category.id} className="relative group hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {/* Icon */}
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    {getIconComponent(category.icon)}
                  </div>
                  
                  {/* Category Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">{category.name}</h3>
                    <Badge 
                      variant="outline" 
                      className={`mt-1 text-xs font-normal border ${getBorderColorClasses(category.name)}`}
                    >
                      <div className="flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        <span>{category.name}</span>
                      </div>
                    </Badge>
                  </div>
                </div>
                
                {/* Delete Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteCategory(category.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 hover:bg-red-50 p-1 h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {categories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No categories yet</h3>
          <p className="text-gray-500 mb-4">Create your first category to get started</p>
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Category
          </Button>
        </div>
      )}
    </div>
  )
}

export default CategoriesOverview
