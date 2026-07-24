import { createBucketClient } from '@cosmicjs/sdk'
import type { Package, Customer, Invoice, Expense } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metafield values in JSX
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getPackages(): Promise<Package[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'packages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Package[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch packages')
  }
}

export async function getCustomers(): Promise<Customer[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'customers' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Customer[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch customers')
  }
}

export async function getInvoices(): Promise<Invoice[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'invoices' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Invoice[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch invoices')
  }
}

export async function getExpenses(): Promise<Expense[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'expenses' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Expense[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch expenses')
  }
}

export function formatCurrency(amount: number | undefined): string {
  if (amount === undefined || amount === null) return '$0.00'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}