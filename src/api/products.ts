import type { Product, ProductsResponse } from './types'

const BASE_URL = 'https://dummyjson.com'

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export interface ProductsCatalogParams {
  search?: string
  category?: string
}

export async function getProductsCatalog(params: ProductsCatalogParams): Promise<ProductsResponse> {
  const search = params.search?.trim()
  const category = params.category?.trim()

  let endpoint = `${BASE_URL}/products`

  if (search) {
    endpoint = `${BASE_URL}/products/search`
  } else if (category) {
    endpoint = `${BASE_URL}/products/category/${encodeURIComponent(category)}`
  }

  const url = new URL(endpoint)
  url.searchParams.set('limit', '0')

  if (search) {
    url.searchParams.set('q', search)
  }

  return getJson<ProductsResponse>(url.toString())
}

export function getProductById(productId: number): Promise<Product> {
  const url = `${BASE_URL}/products/${productId}`
  return getJson<Product>(url)
}

export function getProductCategories(): Promise<string[]> {
  return getJson<string[]>(`${BASE_URL}/products/category-list`)
}
