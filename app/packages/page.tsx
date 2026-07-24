import { getPackages } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import PackageCard from '@/components/PackageCard'
import EmptyState from '@/components/EmptyState'
import type { Package } from '@/types'

export const revalidate = 60

export default async function PackagesPage() {
  const packages = await getPackages()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Packages"
        description="Internet service plans available to your customers"
        icon="📦"
      />

      {packages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg: Package) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="📦"
          title="No packages yet"
          message="Create packages in your Cosmic dashboard to see them here."
        />
      )}
    </div>
  )
}