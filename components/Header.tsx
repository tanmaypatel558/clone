"use client"

import Link from "next/link"
import { ShoppingCart, MapPin } from "lucide-react"
import { LogoImage } from "@/components/ui/logo-image"
import { useCartStore } from "@/lib/store"
import { imageConfig } from "@/lib/image-config"
import { useState, useEffect } from "react"

interface HeaderProps {
  hideHeader: boolean
  onLogoClick?: () => void
  onCartClick?: () => void
}

export default function Header({ hideHeader, onLogoClick, onCartClick }: HeaderProps) {
  const { items } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate cart items only after component is mounted to prevent hydration mismatch
  const cartItems = mounted ? items.reduce((total, item) => total + item.quantity, 0) : 0

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full border-b bg-white shadow-sm ${hideHeader ? 'header-hidden' : ''}`}>
      <div className="container mx-auto flex h-16 items-center justify-between px-3 sm:px-4">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
          <div className="flex items-center flex-shrink-0 ml-[-12px]">
            <button 
              onClick={() => { if (onLogoClick) onLogoClick(); window.location.href = '/'; }}
              className="cursor-pointer"
            >
              <LogoImage
                src={imageConfig.logo.main}
                alt="Pizza Hub"
                width={68}
                height={28}
                className="header-logo hover:scale-105 transition-transform duration-200 sm:w-[100px] sm:h-[40px]"
                priority={true}
              />
            </button>
          </div>
            {/* Mobile small location text */}
            <div className="flex items-center sm:hidden min-w-0">
              <MapPin className="h-3 w-3 flex-shrink-0 text-gray-500 mr-1" />
              <a
                href="https://maps.app.goo.gl/wxnaNKshHaSjgYuv7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-gray-600 truncate hover:underline"
              >
                40986 Fremont Blvd, Fremont, CA
              </a>
            </div>
          <div className="hidden sm:flex items-center space-x-2 text-xs sm:text-sm text-gray-600 min-w-0 flex-1">
            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 text-gray-500 hover:text-blue-600 transition-colors duration-200" />
            <a
              href="https://maps.app.goo.gl/wxnaNKshHaSjgYuv7"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors duration-200 cursor-pointer hover:underline text-xs sm:text-sm truncate"
            >
              <span className="text-xs sm:text-sm truncate">40986 Fremont Blvd, Fremont, California 94538</span>
            </a>
          </div>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
          {/* Mobile nav links */}
          <Link href="/menu" className="inline-block sm:hidden px-2 py-1.5 text-xs font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200">Menu</Link>
          <Link href="/menu/catering" className="inline-block sm:hidden px-2 py-1.5 text-xs font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200">Catering</Link>
          <Link href="/menu" className="hidden sm:inline-block px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200">Menu</Link>
          <Link href="/menu/catering" className="hidden sm:inline-block px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200">Catering</Link>
          {/* Cart button - Icon only, fully responsive */}
          <button
            onClick={() => {
              if (onCartClick) onCartClick();
              window.location.href = '/cart';
            }}
            className="relative bg-white hover:bg-gray-50 hover:scale-105 transition-all duration-200 header-cart-btn border border-gray-300 rounded-lg p-2 flex items-center justify-center"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 hover:rotate-12 transition-transform duration-200 text-black" />
            <div className={`absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center min-w-[20px] transition-opacity duration-200 ${mounted && cartItems > 0 ? 'opacity-100' : 'opacity-0'}`}>
              <span>{mounted ? cartItems : 0}</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
