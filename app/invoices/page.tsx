import { getInvoices } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import InvoiceRow from '@/components/InvoiceRow'
import EmptyState from '@/components/EmptyState'
import type { Invoice } from '@/types'

export const revalidate = 60

export default async function InvoicesPage() {
  const invoices = await getInvoices()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Invoices"
        description="Track billing records and payment statuses"
        icon="🧾"
      />

      {invoices.length > 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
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
                {invoices.map((invoice: Invoice) => (
                  <InvoiceRow key={invoice.id} invoice={invoice} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon="🧾"
          title="No invoices yet"
          message="Create invoices in your Cosmic dashboard to see them here."
        />
      )}
    </div>
  )
}