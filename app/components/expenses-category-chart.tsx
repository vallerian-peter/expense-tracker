"use client"

import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface ExpensesCategoryChartProps {
  data: Array<{
    category: string;
    amount: number;
    fill?: string;
  }>;
  title?: string;
  description?: string;
  className?: string;
}

const defaultChartConfig = {
  amount: {
    label: "Amount",
  },
  food: {
    label: "Food",
    color: "var(--chart-1)",
  },
  transportation: {
    label: "Transportation", 
    color: "var(--chart-2)",
  },
  entertainment: {
    label: "Entertainment",
    color: "var(--chart-3)",
  },
  utilities: {
    label: "Utilities",
    color: "var(--chart-4)",
  },
  healthcare: {
    label: "Healthcare",
    color: "var(--chart-5)",
  },
  other: {
    label: "Other",
    color: "var(--chart-6)",
  },
} satisfies ChartConfig

export function ExpensesCategoryChart({ 
  data, 
  title = "Expenses by Category",
  description = "Monthly expense breakdown",
  className 
}: ExpensesCategoryChartProps) {

  return (
    <Card className={`flex flex-col w-full ${className}`}>
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={defaultChartConfig}
          className="[&_.recharts-pie-label-text]:fill-foreground mx-auto w-full h-[300px] pb-0"
        >
          <PieChart>
            <ChartTooltip 
              content={<ChartTooltipContent 
                hideLabel 
                className="bg-white border-gray-200"
                formatter={(value, name) => [
                  new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  }).format(Number(value)),
                  name
                ]}
              />} 
            />
            <Pie 
              data={data} 
              dataKey="amount" 
              label={({ category, amount, percent }) => 
                `${category}: ${new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(amount)} (${(percent * 100).toFixed(1)}%)`
              }
              nameKey="category" 
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
