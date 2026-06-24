import { useEffect, useRef } from 'react'
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  DoughnutController,
} from 'chart.js'
import { categoryConfig } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'
import type { Category } from '@/lib/types'

Chart.register(ArcElement, Tooltip, Legend, DoughnutController)

interface DonutChartProps {
  totalsByCategory: Partial<Record<Category, number>>
}

export const DonutChart = ({ totalsByCategory }: DonutChartProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  const categories = Object.keys(totalsByCategory) as Category[]
  const hasData = categories.length > 0

  useEffect(() => {
    if (!canvasRef.current || !hasData) return

    if (chartRef.current) {
      chartRef.current.destroy()
      chartRef.current = null
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: categories.map((category) => categoryConfig[category].label),
        datasets: [
          {
            data: categories.map((category) => totalsByCategory[category] ?? 0),
            backgroundColor: categories.map((category) => categoryConfig[category].color + 'cc'),
            borderColor: categories.map((category) => categoryConfig[category].color),
            borderWidth: 1,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        cutout: '68%',
        radius: '90%',
        animation: { animateRotate: true, duration: 600 },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const value = context.raw as number
                const total = (context.dataset.data as number[]).reduce(
                  (sum, amount) => sum + amount, 0
                )
                const percentage = ((value / total) * 100).toFixed(1)
                return ' ' + formatCurrency(value) + ' (' + percentage + '%)'
              },
            },
            backgroundColor: '#1a1a1a',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            titleColor: '#FFFFFF',
            bodyColor: 'rgba(255,255,255,0.6)',
            padding: 12,
          },
        },
      },
    })

    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [totalsByCategory, hasData, categories])

  if (!hasData) {
    return (
      <p
        className="text-center py-12 text-sm"
        style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'DM Sans', sans-serif" }}
      >
        No expenses this month.
      </p>
    )
  }

  return (
    <div className="flex items-center gap-8 flex-wrap">
      <div className="shrink-0 flex items-center justify-center" style={{ width: '200px', height: '200px' }}>
        <canvas ref={canvasRef} width={180} height={180} />
      </div>
      <div className="flex-1 min-w-40">
        {categories.map((category) => {
          const config = categoryConfig[category]
          const amount = totalsByCategory[category] ?? 0
          const total = Object.values(totalsByCategory).reduce((sum, value) => sum + (value ?? 0), 0)
          const percentage = total > 0 ? ((amount / total) * 100).toFixed(1) : '0'
          return (
            <div key={category} className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: config.color }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                  {config.emoji} {config.label}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {formatCurrency(amount)}
                </span>
                <span className="text-xs ml-1.5" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}>
                  {percentage}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}