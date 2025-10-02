"use client"

import { useEffect, useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Header from "@/components/Header"
import ItemModal from "@/components/ItemModal"
import { toast } from "sonner"
import { useCartStore } from "@/lib/store"
import { UnifiedMenu } from "@/components/menu"
import { allowedCategoryTabs, CategorySection, createCategoryAction, getDefaultSectionsData, getMenuDisplayPrice } from "@/lib/products-data"

function MenuPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<string>("pizza")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [sections, setSections] = useState<CategorySection[]>(getDefaultSectionsData())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  useEffect(() => {
    const tabFromUrl = searchParams.get('tab')
    if (tabFromUrl && allowedCategoryTabs.includes(tabFromUrl as any)) {
      setActiveTab(tabFromUrl)
    }
  }, [searchParams])

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab)
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', newTab)
    router.push(`/menu?${params.toString()}`, { scroll: false })
  }

  const { addItem } = useCartStore()

  const toPriceNumber = (value: any): number => {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value) || 0
    if (value && typeof value === 'object') {
      const possible = (value as any).price ?? (value as any).value
      return typeof possible === 'number' ? possible : Number(possible) || 0
    }
    return 0
  }

  const sanitizeItemForModal = (item: any) => {
    if (!item) return item
    const name = typeof item?.name === 'object' ? String(item?.name?.name ?? '') : String(item?.name ?? '')
    const description = typeof item?.description === 'object' ? String(item?.description?.text ?? '') : String(item?.description ?? '')
    const basePrice = toPriceNumber(item?.basePrice)
    const image = typeof item?.image === 'object' ? String(item?.image?.src ?? item?.image?.url ?? '') : String(item?.image ?? '')
    return { ...item, name, description, basePrice, image }
  }

  const openItemModal = (item: any) => {
    setSelectedItem(sanitizeItemForModal(item))
    setIsModalOpen(true)
  }

  const handleAddDrink = (drink: any) => {
    try {
      const cartItem = {
        id: Date.now(),
        name: drink.name,
        category: "drink" as const,
        type: "beverage" as const,
        size: "Regular",
        toppings: [] as string[],
        price: drink.basePrice,
        quantity: 1,
        image: drink.image,
        basePrice: drink.basePrice,
      }
      addItem(cartItem)
      toast.success(`${drink.name} added to cart!`)
    } catch (error) {
      toast.error("Failed to add item to cart")
    }
  }

  const handleAddItem = (item: any, quantity: number = 1) => {
    const cartItem = { ...item, id: Date.now(), quantity, price: item.price || item.basePrice || 0 }
    addItem(cartItem)
    toast.success(`${item.name} added to cart!`)
  }

  const filteredSections: CategorySection[] = sections.map(s => ({
    ...s,
    items: (s.items || []).filter((item: any) => String(item.name || '').toLowerCase().includes(searchTerm.toLowerCase()))
  }))

  const sectionsWithActions = filteredSections.map(s => {
    const safeItems = (s.items || []).map((it: any) => ({
      ...it,
      name: typeof it?.name === 'object' ? String(it?.name?.name ?? '') : String(it?.name ?? ''),
      description: typeof it?.description === 'object' ? String(it?.description?.text ?? '') : String(it?.description ?? ''),
      priceText: String((() => { try { return getMenuDisplayPrice(it) } catch { return '$0.00' } })()),
    }))
    return {
      ...s,
      items: safeItems,
      action: createCategoryAction(s.key, {
        onOpenModal: openItemModal,
        onAddDrink: handleAddDrink,
        onAddItem: handleAddItem,
      })
    }
  })

  return (
    <div className="min-h-screen bg-white">
      <Header hideHeader={false} />

      <section className="py-14 border-b">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <Input type="search" placeholder="Search the full menu" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full max-w-md" />
          </div>
          <div className="flex justify-center mb-1 sm:mb-6">
            <div className="grid w-full grid-cols-5 md:grid-cols-5 lg:grid-cols-10 gap-1 sm:gap-2 max-w-6xl mx-auto">
              {sections.filter(sec => sec.items && sec.items.length > 0).map(sec => (
                <Button key={sec.key} variant={activeTab === sec.key ? "default" : "outline"} onClick={() => handleTabChange(sec.key)} className="text-xs md:text-sm w-full h-10 flex items-center justify-center px-0 border-gray-200 hover:border-gray-300">
                  {sec.title}
                </Button>
              ))}
            </div>
          </div>

          <UnifiedMenu activeTab={activeTab} searchTerm={searchTerm} sections={sectionsWithActions} />
        </div>
      </section>

      {isModalOpen && selectedItem && (
        <ItemModal
          selectedItem={selectedItem}
          onAddToCart={(item, quantity) => handleAddItem(item, quantity)}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white"></div>}>
      <MenuPageContent />
    </Suspense>
  )
}


