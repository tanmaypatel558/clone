"use client"

import { useMemo, useState } from "react"
import Header from "@/components/Header"
import { UnifiedMenu } from "@/components/menu"
import ItemModal from "@/components/ItemModal"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/store"
import { CategorySection, createCategoryAction, getMenuDisplayPrice } from "@/lib/products-data"

type CateringItem = any

const cateringEntree: CateringItem[] = [
  // Pasta and salads (half-pan style) $44.97, salads $23.97
  { id: 9000, name: "Spaghetti and Meatballs", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/placeholders/generic-food-2.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9001, name: "Jambalaya", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/placeholders/generic-food-2.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9002, name: "Spicy Meatballs", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/placeholders/generic-food-2.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9003, name: "Pasta Primavera", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/placeholders/generic-food-2.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9004, name: "Cheese Ravioli", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/menu/pasta/Cheese Ravioli.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9005, name: "Meat Lasagna", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/placeholders/generic-food-1.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9006, name: "Chicken Fettuccine Alfredo", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/menu/pasta/Chicken Penne Alfredo.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9007, name: "Tortellini", description: "Half pan. Feeds 6-8", category: "pasta", label: "Catering", image: "/images/menu/pasta/Tortellini.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 44.97 } ] },
  { id: 9008, name: "House Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/House Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  { id: 9009, name: "Caesar Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/Caesar Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  { id: 9010, name: "Baby Mix Greens Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/Baby Mix Greens Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  { id: 9011, name: "Greek Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/Greek Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  { id: 9012, name: "Antipasto Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/Antipasto Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  { id: 9013, name: "Spinach Salad", description: "Half pan. Feeds 6-8", category: "salad", label: "Catering", image: "/images/menu/salads/Spinach Salad.jpg", sizes: [ { name: "Half Pan (6-8 people)", price: 23.97 } ] },
  // King Kong pizzas
  { id: 9014, name: "King Kong Cheese Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Cheese Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 39.99 } ] },
  { id: 9015, name: "King Kong Afghani Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Afghani Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9016, name: "King Kong All Meat Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/All Meat Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9017, name: "King Kong Buffalo, Chicken & Bacon Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Buffalo Chicken Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9018, name: "King Kong Combination Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Combination Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9019, name: "King Kong Mexican Style Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Mexican Style Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9020, name: "King Kong Hawaiian Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Hawaiian Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9021, name: "King Kong L.A. Super Combo Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/L.A. Super Combo Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9022, name: "King Kong Pesto Shrimp Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Pesto Shrimp Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9023, name: "King Kong BBQ Chicken Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Barbeque Chicken Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9024, name: "King Kong Chicken Alfredo Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Chicken Alfredo Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9025, name: "King Kong Chicken Tikkah Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Chicken Tikka pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9026, name: "King Kong Chipotle Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Mexican Style Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9027, name: "King Kong Garlic Chicken Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Greek Spinach Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9028, name: "King Kong Gourmet Chicken Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Gourmet Chicken Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9029, name: "King Kong Indian Specialty Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Indian Specialty Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9030, name: "King Kong Pesto Chicken Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Pesto Chicken Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9031, name: "King Kong Tuscany Delight Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Tuscany Delight Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9032, name: "King Kong White Chicken Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/White Chicken Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9033, name: "King Kong All Green Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/All Green Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9034, name: "King Kong Greek Spinach Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Greek Spinach Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9035, name: "King Kong Greek Style Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Greek Style Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  { id: 9036, name: "King Kong Vegetarian Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Vegetarian Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 49.99 } ] },
  // Sandwiches (10 sandwiches $99.99)
  { id: 9037, name: "10 Sandwiches", description: "Assorted sandwiches platter", category: "subs", label: "Catering", image: "/images/placeholders/generic-food-3.jpg", sizes: [ { name: "Platter", price: 99.99 } ] },
  // Margherita KK special price
  { id: 9038, name: "King Kong Margherita Pizza", description: "24\". Feeds 6-8", category: "pizza", label: "Catering", image: "/images/menu/pizza/Margherita Pizza.jpg", sizes: [ { name: "King Kong/24 inch", price: 41.99 } ] },
]

const cateringSides: CateringItem[] = [
  { id: 9100, name: "Teriyaki Wings", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Teriyaki Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9101, name: "Buffalo Wings", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Buffalo Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9102, name: "BBQ Wings", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Barbeque Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9103, name: "Mango Habanero Wing", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Mango Habanero Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9104, name: "Lemon Pepper Wings", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Lemon Pepper Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9105, name: "Honey Garlic Wings", description: "Catering tray", category: "wings", label: "Catering", image: "/images/menu/wings/Honey Garlic Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
  { id: 9106, name: "Plain Wings", description: "Crispy, no sauce", category: "wings", label: "Catering", image: "/images/menu/wings/Plain Wings.jpg", sizes: [ { name: "32 pieces", price: 40.96 } ] },
]

function CateringPageContent() {
  const [activeTab, setActiveTab] = useState<string>("pizza")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const { addItem } = useCartStore()

  const sections: CategorySection[] = useMemo(() => {
    const entreeWithPrice = cateringEntree.map((it) => ({
      ...it,
      priceText: getMenuDisplayPrice(it),
    }))
    const sidesWithPrice = cateringSides.map((it) => ({
      ...it,
      priceText: getMenuDisplayPrice(it),
    }))
    return [
      { key: "pizza", title: "Catering Entree", items: entreeWithPrice },
      { key: "wings", title: "Catering Sides", items: sidesWithPrice },
    ] as unknown as CategorySection[]
  }, [])

  const filteredSections: CategorySection[] = useMemo(() => {
    if (!searchTerm) return sections
    const term = searchTerm.toLowerCase()
    return sections.map((s) => ({
      ...s,
      items: (s.items || []).filter((item: any) => String(item.name || "").toLowerCase().includes(term))
    }))
  }, [searchTerm, sections])

  const openItemModal = (item: any) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }
  const handleAddItem = (item: any, quantity?: number) => {
    const qty = quantity && quantity > 0 ? quantity : 1
    const resolvedPrice =
      (typeof item.price === 'number' ? item.price : undefined) ??
      (typeof item.basePrice === 'number' ? item.basePrice : undefined) ??
      (Array.isArray(item.sizes) && item.sizes.length > 0 ? Number(item.sizes[0]?.price || 0) : 0)
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: qty,
      price: resolvedPrice,
      image: item.image,
    }
    addItem(cartItem)
  }
  const handleAddDrink = (item: any) => {
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: 1,
      price: (typeof item.price === 'number' ? item.price : undefined) ?? item.basePrice ?? 0,
      image: item.image,
    }
    addItem(cartItem)
  }

  const sectionsWithActions = filteredSections.map(s => ({
    ...s,
    items: (s.items || []).map((it: any) => ({
      ...it,
      name: typeof it?.name === 'object' ? String(it?.name?.name ?? '') : String(it?.name ?? ''),
      description: typeof it?.description === 'object' ? String(it?.description?.text ?? '') : String(it?.description ?? ''),
      priceText: String((() => { try { return getMenuDisplayPrice(it) } catch { return '$0.00' } })()),
    })),
    action: createCategoryAction(s.key as any, {
      onOpenModal: openItemModal,
      onAddDrink: handleAddDrink,
      onAddItem: handleAddItem,
    })
  }))

  return (
    <div className="min-h-screen bg-white">
      <Header hideHeader={false} />

      <section className="py-14 border-b">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <Input type="search" placeholder="Search catering" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full max-w-md" />
          </div>
          <div className="flex justify-center mb-1 sm:mb-6">
            <div className="grid w-full grid-cols-2 gap-1 sm:gap-2 max-w-2xl mx-auto">
              {[{ key: "pizza", title: "Catering Entree" }, { key: "wings", title: "Catering Sides" }].map(sec => (
                <Button key={sec.key} variant={(activeTab === sec.key) ? "default" : "outline"} onClick={() => setActiveTab(sec.key)} className="text-xs md:text-sm w-full h-10 flex items-center justify-center px-0 border-gray-200 hover:border-gray-300">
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

export default function Page() {
  return (
    <CateringPageContent />
  )
}


