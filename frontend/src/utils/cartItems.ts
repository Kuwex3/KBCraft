import type { NewCartItem } from '../types/cart'
import type { Product } from '../types/product'

export const productToCartItem = (product: Product): NewCartItem => ({
  kind: 'product',
  productId: product.id,
  name: product.name,
  price: product.price,
  image: product.image,
})