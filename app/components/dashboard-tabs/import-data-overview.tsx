'use client'

import React, { useState, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Upload, 
  File, 
  Download,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'

interface ImportedFile {
  id: string
  name: string
  size: number
  type: string
  status: 'pending' | 'processing' | 'success' | 'error'
  error?: string
}

const ImportDataOverview = () => {
  const [isDragOver, setIsDragOver] = useState(false)
  const [importedFiles, setImportedFiles] = useState<ImportedFile[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      handleFiles(files)
    }
  }

  const handleFiles = (files: File[]) => {
    const newFiles: ImportedFile[] = files.map(file => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'pending' as const
    }))
    
    setImportedFiles(prev => [...prev, ...newFiles])
    
    // Simulate processing
    setIsProcessing(true)
    setTimeout(() => {
      setImportedFiles(prev => 
        prev.map(file => 
          file.status === 'pending' 
            ? { ...file, status: 'success' as const }
            : file
        )
      )
      setIsProcessing(false)
    }, 2000)
  }

  const removeFile = (fileId: string) => {
    setImportedFiles(prev => prev.filter(file => file.id !== fileId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-600" />
      case 'processing':
        return <div className="h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      default:
        return <File className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success':
        return 'Imported successfully'
      case 'error':
        return 'Import failed'
      case 'processing':
        return 'Processing...'
      default:
        return 'Ready to import'
    }
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Import Transactions</h2>
        <p className="text-gray-600 mt-1">Upload CSV or Excel files to quickly import your transaction history</p>
      </div>

      {/* Drag and Drop Area */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
        <CardContent className="p-8">
          <div
            className={`text-center ${isDragOver ? 'bg-blue-50' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <File className="h-8 w-8 text-gray-400" />
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Drag and drop your file here, or click to browse
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Supports CSV and Excel files up to 10MB
                </p>
              </div>

              <Button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={isProcessing}
              >
                <Upload className="h-4 w-4 mr-2" />
                Choose File
              </Button>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".csv,.xlsx,.xls"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Imported Files List */}
      {importedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Imported Files</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {importedFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(file.status)}
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(file.size)} • {getStatusText(file.status)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {file.status === 'success' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFile(file.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* CSV Format Example */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">CSV Format Example</CardTitle>
          <p className="text-sm text-gray-600">
            Your CSV file should follow this format for successful import
          </p>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-300 rounded-lg p-4 overflow-x-auto">
            <pre className="text-gray-600 text-sm font-mono">
{`date,description,amount,category,type
2024-01-15,Grocery Shopping,-120.50,Food,expense
2024-01-16,Salary,3500.00,Income,income
2024-01-17,Gas Station,-45.00,Transportation,expense
2024-01-18,Netflix Subscription,-15.99,Entertainment,expense`}
            </pre>
          </div>
          
          <div className="mt-4 space-y-2">
            <h4 className="font-medium text-gray-900">Required Columns:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li><strong>date:</strong> Transaction date (YYYY-MM-DD format)</li>
              <li><strong>description:</strong> Transaction description</li>
              <li><strong>amount:</strong> Transaction amount (negative for expenses, positive for income)</li>
              <li><strong>category:</strong> Transaction category</li>
              <li><strong>type:</strong> Transaction type (income or expense)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Download Template */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Need a template?</h3>
              <p className="text-sm text-gray-600">Download our CSV template to get started</p>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download Template</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="flex items-center justify-center p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-blue-700 font-medium">Processing your files...</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default ImportDataOverview
