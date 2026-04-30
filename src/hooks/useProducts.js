import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const API_BASE_URL = 'https://fakestoreapi.com'

const fetchProducts = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/products`)
  return data
}

const fetchProduct = async (id) => {
  const { data } = await axios.get(`${API_BASE_URL}/products/${id}`)
  return data
}

const fetchCategories = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/products/categories`)
  return data
}

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  })
}

export const useProduct = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  })
}

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })
}