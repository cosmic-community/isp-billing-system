import { getCustomers } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import CustomerCard from '@/components/CustomerCard'
import EmptyState from '@/components/EmptyState'
import type { Customer } from '@/types'

export const revalidate = 60

export default async function CustomersPage() {
  const customers = await getCustomers()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Customers"
        description="Manage your ISP subscribers and their connection status"
        icon="👤"
      />

      {customers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer: Customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="👤"
          title="No customers yet"
          message="Add customers in your Cosmic dashboard to see them here."
        />
      )}
    </div>
  )
}