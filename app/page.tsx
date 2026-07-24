import Link from 'next/link'
import { getCustomers, getInvoices, getExpenses, getPackages, formatCurrency, getMetafieldValue } from '@/lib/cosmic'
import StatCard from '@/components/StatCard'
import InvoiceRow from '@/components/InvoiceRow'
import type { Invoice, Expense, Customer } from '@/types'

export const revalidate = 60

export default async function DashboardPage() {
  const [customers, invoices, expenses, packages] = await Promise.all([
    getCustomers(),
    getInvoices(),
    getExpenses(),
    getPackages(),
  ])

  const activeCustomers = customers.filter((c: Customer) => {
    const status = getMetafieldValue(c.metadata?.connection_status).toLowerCase()
    return status.includes('active') || status.includes('connected')
  }).length

  const totalRevenue = invoices.reduce((sum: number, inv: Invoice) => {
    const status = getMetafieldValue(inv.metadata?.payment_status).toLowerCase()
    if (status.includes('paid')) {
      return sum + (inv.metadata?.amount || 0)
    }
    return sum
  }, 0)

  const pendingInvoices = invoices.filter((inv: Invoice) => {
    const status = getMetafieldValue(inv.metadata?.payment_status).toLowerCase()
    return status.includes('pending') || status.includes('unpaid') || status.includes('overdue')
  }).length

  const monthlyExpenses = expenses.reduce(
    (sum: number, exp: Expense) => sum + (exp.metadata?.amount || 0),
    0
  )

  const recentInvoices = invoices.slice(0, 5)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-500">Overview of your ISP billing operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard
          label="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon="💵"
          accent="bg-green-100"
        />
        <StatCard
          label="Active Customers"
          value={`${activeCustomers} / ${customers.length}`}
          icon="👤"
          accent="bg-brand-100"
        />
        <StatCard
          label="Pending Invoices"
          value={String(pendingInvoices)}
          icon="🧾"
          accent="bg-yellow-100"
        />
        <StatCard
          label="Total Expenses"
          value={formatCurrency(monthlyExpenses)}
          icon="💰"
          accent="bg-amber-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <Link
          href="/packages"
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">📦</div>
          <h3 className="font-semibold text-gray-900">Packages</h3>
          <p className="text-sm text-gray-500 mt-1">{packages.length} plans available</p>
        </Link>
        <Link
          href="/customers"
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">👥</div>
          <h3 className="font-semibold text-gray-900">Customers</h3>
          <p className="text-sm text-gray-500 mt-1">{customers.length} subscribers</p>
        </Link>
        <Link
          href="/expenses"
          className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">💰</div>
          <h3 className="font-semibold text-gray-900">Expenses</h3>
          <p className="text-sm text-gray-500 mt-1">{expenses.length} recorded costs</p>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Invoices</h2>
          <Link href="/invoices" className="text-sm text-brand-600 hover:text-brand-700 font-medium">
            View all →
          </Link>
        </div>
        {recentInvoices.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 font-medium">Invoice</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Period</th>
                  <th className="px-4 py-3 font-medium hidden lg:table-cell">Due Date</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map((invoice: Invoice) => (
                  <InvoiceRow key={invoice.id} invoice={invoice} />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">No invoices found</div>
        )}
      </div>
    </div>
  )
}