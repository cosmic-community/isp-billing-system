import type { Package } from '@/types'
import { getMetafieldValue, formatCurrency } from '@/lib/cosmic'

interface PackageCardProps {
  pkg: Package
}

export default function PackageCard({ pkg }: PackageCardProps) {
  if (!pkg) return null

  const name = getMetafieldValue(pkg.metadata?.package_name) || pkg.title
  const speed = pkg.metadata?.speed_mbps
  const price = pkg.metadata?.monthly_price
  const description = getMetafieldValue(pkg.metadata?.description)
  const active = pkg.metadata?.active

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-brand-100 flex items-center justify-center text-2xl">
            📦
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            {speed !== undefined && (
              <p className="text-sm text-gray-500">{speed} Mbps</p>
            )}
          </div>
        </div>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {active ? 'Active' : 'Inactive'}
        </span>
      </div>

      {description && (
        <p className="text-sm text-gray-600 mb-4 flex-1">{description}</p>
      )}

      <div className="mt-auto pt-4 border-t border-gray-100">
        <span className="text-2xl font-bold text-gray-900">
          {formatCurrency(price)}
        </span>
        <span className="text-sm text-gray-500"> / month</span>
      </div>
    </div>
  )
}