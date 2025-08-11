'use client'

import { useState } from 'react'
import type { Produto } from '@/lib/supabase/types'

export function useProducts() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchProducts = async () => {
    console.log('📦 Mock: Returning demo products')
    return {
      produtos: [],
      total: 0,
      pagina: 1,
      total_paginas: 0
    }
  }

  const searchProducts = async (termo: string) => {
    console.log('🔍 Mock: Searching for:', termo)
    return []
  }

  const getProduct = async (id: string) => {
    console.log('📦 Mock: Getting product:', id)
    return null
  }

  const getCategories = async () => {
    console.log('📂 Mock: Getting categories')
    return []
  }

  const getBrands = async () => {
    console.log('🏷️ Mock: Getting brands')
    return []
  }

  const getRelatedProducts = async () => {
    console.log('🔗 Mock: Getting related products')
    return []
  }

  const getPromotionalProducts = async () => {
    console.log('🎯 Mock: Getting promotional products')
    return []
  }

  const getLowStockProducts = async () => {
    console.log('⚠️ Mock: Getting low stock products')
    return []
  }

  const updateStock = async () => {
    console.log('📊 Mock: Stock updated')
    return true
  }

  const updatePrice = async () => {
    console.log('💰 Mock: Price updated')
    return true
  }

  const toggleProductStatus = async () => {
    console.log('🔄 Mock: Product status toggled')
    return true
  }

  return {
    produtos,
    loading,
    error,
    fetchProducts,
    searchProducts,
    getProduct,
    getCategories,
    getBrands,
    getRelatedProducts,
    getPromotionalProducts,
    getLowStockProducts,
    updateStock,
    updatePrice,
    toggleProductStatus
  }
}