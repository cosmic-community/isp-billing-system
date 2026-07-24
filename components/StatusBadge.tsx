interface StatusBadgeProps {
  status: string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  if (!status) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
        Unknown
      </span>
    )
  }

  const normalized = status.toLowerCase()
  let classes = 'bg-gray-100 text-gray-700'

  if (normalized.includes('active') || normalized.includes('paid') || normalized.includes('connected')) {
    classes = 'bg-green-100 text-green-800'
  } else if (normalized.includes('pending') || normalized.includes('processing')) {
    classes = 'bg-yellow-100 text-yellow-800'
  } else if (
    normalized.includes('inactive') ||
    normalized.includes('unpaid') ||
    normalized.includes('overdue') ||
    normalized.includes('disconnected') ||
    normalized.includes('suspended')
  ) {
    classes = 'bg-red-100 text-red-800'
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}>
      {status}
    </span>
  )
}