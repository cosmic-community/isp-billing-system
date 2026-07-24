import { getExpenses, formatCurrency } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import ExpenseCard from '@/components/ExpenseCard'
import EmptyState from '@/components/EmptyState'
import type { Expense } from '@/types'

export const revalidate = 60

export default async function ExpensesPage() {
  const expenses = await getExpenses()

  const total = expenses.reduce(
    (sum: number, exp: Expense) => sum + (exp.metadata?.amount || 0),
    0
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Expenses"
        description="Track operational costs including products, salaries, and rent"
        icon="💰"
      />

      {expenses.length > 0 && (
        <div className="bg-brand-600 text-white rounded-xl p-6 mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm text-brand-100">Total Expenses</p>
            <p className="text-3xl font-bold">{formatCurrency(total)}</p>
          </div>
          <div className="text-4xl">💰</div>
        </div>
      )}

      {expenses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expenses.map((expense: Expense) => (
            <ExpenseCard key={expense.id} expense={expense} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="💰"
          title="No expenses yet"
          message="Add expenses in your Cosmic dashboard to see them here."
        />
      )}
    </div>
  )
}