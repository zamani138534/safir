import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'chapsafir_cart'

// توجه: فایل طرح (design_file) یک آبجکت File است و در localStorage قابل ذخیره نیست،
// بنابراین فقط نام فایل برای نمایش ذخیره می‌شود و در صورت رفرش صفحه، فایل باید دوباره آپلود شود.
function serialize(items) {
  return items.map(({ designFile, ...rest }) => ({
    ...rest,
    designFileName: designFile?.name || rest.designFileName || null,
  }))
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialize(items)))
  }, [items])

  const addToCart = useCallback((entry) => {
    const cartItemId = `${entry.product.id}-${entry.variant?.id || 'base'}-${Date.now()}`
    setItems((prev) => [...prev, { cartItemId, ...entry }])
  }, [])

  const updateItem = useCallback((cartItemId, changes) => {
    setItems((prev) => prev.map((it) => (it.cartItemId === cartItemId ? { ...it, ...changes } : it)))
  }, [])

  const removeFromCart = useCallback((cartItemId) => {
    setItems((prev) => prev.filter((it) => it.cartItemId !== cartItemId))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const unitPrice = (item) => {
    const base = item.variant?.price ?? item.product.base_price
    const designFee = item.designOption === 'custom' ? (item.product.custom_design_fee || 0) : 0
    return base + designFee
  }

  const cartTotal = useMemo(
    () => items.reduce((sum, item) => sum + unitPrice(item) * item.quantity, 0),
    [items]
  )

  const cartCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])

  return (
    <CartContext.Provider
      value={{ items, addToCart, updateItem, removeFromCart, clearCart, cartTotal, cartCount, unitPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
