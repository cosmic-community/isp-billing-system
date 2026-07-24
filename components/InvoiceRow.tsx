import type { Invoice } from '@/types'
import { getMetafieldValue, formatCurrency } from '@/lib/cosmic'
import StatusBadge from '@/components/StatusBadge'

interface InvoiceRowProps {
  invoice: Invoice
}

export default function InvoiceRow({ invoice }: InvoiceRowProps) {
  if (!invoice) return null

  const invoiceNumber = getMetafieldValue(invoice.metadata?.invoice_number) || invoice.title
  const customer = invoice.metadata?.customer
  const customerName = customer
    ? getMetafieldValue(customer.metadata?.full_name) || customer.title
    : 'Unknown'
  const amount = invoice.metadata?.amount
  const billingPeriod = getMetafieldValue(invoice.metadata?.billing_period)
  const dueDate = getMetafieldValue(invoice.metadata?.due_date)
  const status = getMetafieldValue(invoice.metadata?.payment_status)

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="px-4 py-4 font-medium text-gray-900">{invoiceNumber}</td>
      <td className="px-4 py-4 text-gray-600">{customerName}</td>
      <td className="px-4 py-4 text-gray-600 hidden md:table-cell">{billingPeriod || '—'}</td>
      <td className="px-4 py-4 text-gray-600 hidden lg:table-cell">{dueDate || '—'}</td>
      <td className="px-4 py-4 font-semibold text-gray-900">{formatCurrency(amount)}</td>
      <td className="px-4 py-4">{status ? <StatusBadge status={status} /> : '—'}</td>
    </tr>
  )
}