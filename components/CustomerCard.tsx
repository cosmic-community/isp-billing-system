import type { Customer } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StatusBadge from '@/components/StatusBadge'

interface CustomerCardProps {
  customer: Customer
}

export default function CustomerCard({ customer }: CustomerCardProps) {
  if (!customer) return null

  const name = getMetafieldValue(customer.metadata?.full_name) || customer.title
  const email = getMetafieldValue(customer.metadata?.email)
  const phone = getMetafieldValue(customer.metadata?.phone)
  const address = getMetafieldValue(customer.metadata?.address)
  const status = getMetafieldValue(customer.metadata?.connection_status)
  const pkg = customer.metadata?.package
  const packageName = pkg
    ? getMetafieldValue(pkg.metadata?.package_name) || pkg.title
    : ''

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center font-semibold">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            {packageName && (
              <p className="text-sm text-gray-500">{packageName}</p>
            )}
          </div>
        </div>
        {status && <StatusBadge status={status} />}
      </div>

      <div className="space-y-2 text-sm">
        {email && (
          <div className="flex items-center gap-2 text-gray-600">
            <span>✉️</span>
            <span className="truncate">{email}</span>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-2 text-gray-600">
            <span>📞</span>
            <span>{phone}</span>
          </div>
        )}
        {address && (
          <div className="flex items-center gap-2 text-gray-600">
            <span>📍</span>
            <span className="truncate">{address}</span>
          </div>
        )}
      </div>
    </div>
  )
}