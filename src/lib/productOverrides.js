'use client'

import { useEffect, useState } from 'react'
import { createClient } from './supabase/client'

/**
 * Merges a static product object with any Supabase override record.
 */
export function mergeProductOverride(product, overrideData) {
  if (!product || !overrideData) return product
  return {
    ...product,
    ...overrideData,
    images: Array.isArray(overrideData.images) && overrideData.images.length > 0
      ? overrideData.images
      : product.images,
    image: overrideData.image || (Array.isArray(overrideData.images) && overrideData.images[0]) || product.image,
    benefits: Array.isArray(overrideData.benefits) ? overrideData.benefits : product.benefits,
    keyIngredients: Array.isArray(overrideData.keyIngredients) ? overrideData.keyIngredients : product.keyIngredients,
  }
}

/**
 * Fetches live product overrides from Supabase `product_overrides` table.
 * Gracefully falls back to empty map if the table isn't created yet.
 */
export function useProductOverrides() {
  const [overrides, setOverrides] = useState({})

  useEffect(() => {
    let active = true
    const supabase = createClient()

    supabase
      .from('product_overrides')
      .select('slug, data')
      .then(({ data, error }) => {
        if (!active || error || !Array.isArray(data)) return
        const map = {}
        for (const row of data) {
          if (row?.slug && row?.data) {
            map[row.slug] = row.data
          }
        }
        setOverrides(map)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  return overrides
}
