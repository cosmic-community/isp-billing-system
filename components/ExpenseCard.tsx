import type { Expense } from '@/types'
import { getMetafieldValue, formatCurrency } from '@/lib/cosmic'

interface ExpenseCardProps {
  expense: Expense
}

function categoryIcon(category: string): string {
  const c = category.toLowerCase()
  if (c.includes('salary') || c.includes('salery')) return '👥'
  if (c.includes('rent')) return '🏢'
  if (c.includes('product')) return '📦'
  return '💰'
}

export default function ExpenseCard({ expense }: ExpenseCardProps) {
  if (!expense) return null

  const title = getMetafieldValue(expense.metadata?.expense_title) || expense.title
  const category = getMetafieldValue(expense.metadata?.category)
  const amount = expense.metadata?.amount
  const description = getMetafieldValue(expense.metadata?.description)
  const date = getMetafieldValue(expense.metadata?.date)

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-amber-100 flex items-center justify-center text-xl">
            {categoryIcon(category)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            {category && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 mt-1">
                {category}
              </span>
            )}
          </div>
        </div>
        <span className="text-lg font-bold text-gray-900">{formatCurrency(amount)}</span>
      </div>

      {description && (
        <p className="text-sm text-gray-600 mb-2">{description}</p>
      )}
      {date && <p className="text-xs text-gray-400">{date}</p>}
    </div>
  )
}