import {
  LayoutGrid, Image, CreditCard, FileText, FileImage, Sticker, Stamp,
  Package, ShoppingBag, Megaphone, BookOpen, Gift,
} from 'lucide-react'

const ICON_MAP = {
  LayoutGrid, Image, CreditCard, FileText, FileImage, Sticker, Stamp,
  Package, ShoppingBag, Megaphone, BookOpen, Gift,
}

export function getIcon(name) {
  return ICON_MAP[name] || LayoutGrid
}
