'use client'

import { Navbar05 } from '@/components/ui/shadcn-io/navbar-05'
import React from 'react'
import { FaArrowTrendUp } from 'react-icons/fa6'
import { useRouter } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LayoutDashboard, 
  CreditCard, 
  Tag, 
  Wallet, 
  Upload 
} from 'lucide-react'
import StatusCard from '@/app/components/status-card'
import FinancialOverview from '@/app/components/dashboard-tabs/financial_overview'
import TransactionsOverview from '@/app/components/dashboard-tabs/transactions-overview'
import CategoriesOverview from '@/app/components/dashboard-tabs/categories-overview'
import SubscriptionsOverview from '@/app/components/dashboard-tabs/subscriptions-overview'
import ImportDataOverview from '@/app/components/dashboard-tabs/import-data-overview'

const Dashboard = () => {
  const router = useRouter()

  const customLogo = (
    <div className="flex items-center space-x-3">
      <div className="bg-blue-500 p-2 rounded-md flex items-center justify-center">
        <FaArrowTrendUp size={16} color="#fff" />
      </div>
      <div className="flex flex-col items-start justify-center">
        <span className="font-bold text-xl text-black">ExpenseFlow</span>
        <span className="text-sm text-gray-500">Track your financial journey</span>
      </div>
    </div>
  )

  const handleUserItemClick = (item: string) => {
    switch (item) {
      case 'profile':
        router.push('/screens/profile')
        break
      case 'settings':
        router.push('/screens/settings')
        break
      case 'logout':
        // Handle logout logic here
        console.log('Logout clicked')
        break
      default:
        break
    }
  }

  const userName = 'Vallerian Mchau';
  const userEmail = 'vallerian@gmail.com';
  const userAvatar = userName.split(' ').map(n => n[0]).join('');

  return (
    <div>
      {/* Navbar */}
      <Navbar05 
        className='border-b-2 border-gray-600/20'
        logo={customLogo}
        logoHref="/"
        userName={userName}
        userEmail={userEmail}
        userAvatar={userAvatar}
        onUserItemClick={handleUserItemClick}
      />

      <div className="dashboard-body bg-gray-300/10 w-full min-h-screen">
        <div className="max-w-screen-2xl mx-auto">
           {/* Tabs + Body */}
           <Tabs defaultValue="overview" className="w-full rounded-md p-5 h-auto">
             <div className="w-full overflow-x-auto">
               <TabsList className='bg-white border border-gray-200 rounded-full px-1 w-auto min-w-max flex-nowrap mx-auto md:mx-0'>
                 <TabsTrigger 
                   value="overview" 
                   className="flex items-center gap-2 px-2 sm:px-3 whitespace-nowrap data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800 data-[state=active]:rounded-full data-[state=active]:border-blue-200"
                 >
                   <LayoutDashboard className="h-4 w-4 flex-shrink-0" />
                   <span className="hidden sm:inline md:inline">Overview</span>
                 </TabsTrigger>
                 <TabsTrigger 
                   value="transactions" 
                   className="flex items-center gap-2 px-2 sm:px-3 whitespace-nowrap data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800 data-[state=active]:rounded-full data-[state=active]:border-blue-200"
                 >
                   <CreditCard className="h-4 w-4 flex-shrink-0" />
                   <span className="hidden sm:inline md:inline">Transactions</span>
                 </TabsTrigger>
                 <TabsTrigger 
                   value="categories" 
                   className="flex items-center gap-2 px-2 sm:px-3 whitespace-nowrap data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800 data-[state=active]:rounded-full data-[state=active]:border-blue-200"
                 >
                   <Tag className="h-4 w-4 flex-shrink-0" />
                   <span className="hidden sm:inline md:inline">Categories</span>
                 </TabsTrigger>
                 <TabsTrigger 
                   value="subscriptions" 
                   className="flex items-center gap-2 px-2 sm:px-3 whitespace-nowrap data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800 data-[state=active]:rounded-full data-[state=active]:border-blue-200"
                 >
                   <Wallet className="h-4 w-4 flex-shrink-0" />
                   <span className="hidden sm:inline md:inline">Subscriptions</span>
                 </TabsTrigger>
                 <TabsTrigger 
                   value="import" 
                   className="flex items-center gap-2 px-2 sm:px-3 whitespace-nowrap data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800 data-[state=active]:rounded-full data-[state=active]:border-blue-200"
                 >
                   <Upload className="h-4 w-4 flex-shrink-0" />
                   <span className="hidden sm:inline md:inline">Import Data</span>
                 </TabsTrigger>
               </TabsList>
             </div>
             
              {/* Screens Tabs Content */}
              <TabsContent value="overview" className="mt-6">
               <FinancialOverview />
              </TabsContent>
             <TabsContent value="transactions" className="mt-6">
               <TransactionsOverview />
             </TabsContent>
             <TabsContent value="categories" className="mt-6">
               <CategoriesOverview />
             </TabsContent>
        <TabsContent value="subscriptions" className="mt-6">
          <SubscriptionsOverview />
        </TabsContent>
        <TabsContent value="import" className="mt-6">
          <ImportDataOverview />
        </TabsContent>
           </Tabs>

        </div>
      </div>
     
    </div>
  )
}

export default Dashboard