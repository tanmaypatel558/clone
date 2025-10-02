"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import { LogoImage } from "@/components/ui/logo-image"

import { Button } from "@/components/ui/button"

import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

import { useCartStore } from "@/lib/store"
import { imageConfig } from "@/lib/image-config"
import { toast } from "sonner"
import { useIsMobile } from "@/components/ui/use-mobile"
import ItemModal from "@/components/ItemModal"
import PopupModal from "@/components/PopupModal"
import AIButton from "@/components/AIButton"
import Header from "@/components/Header"

// Import product data from lib
import { allowedCategoryTabs, getDefaultSectionsData, CategorySection, createCategoryAction, getMenuDisplayPrice } from "@/lib/products-data"
// Admin features removed; ignore stored admin data

// Import the new menu components
import { UnifiedMenu } from "@/components/menu"





function HomePageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("pizza")
  const [sections, setSections] = useState<CategorySection[]>(
    (() => {
      const sanitizeItemForCard = (it: any) => ({
        ...it,
        name: typeof it?.name === 'object' ? String(it?.name?.name ?? '') : String(it?.name ?? ''),
        description: typeof it?.description === 'object' ? String(it?.description?.text ?? '') : String(it?.description ?? ''),
      })
      return getDefaultSectionsData().map(sec => ({
        ...sec,
        items: (sec.items || []).map(sanitizeItemForCard)
      }))
    })()
  )
  const [selectedPizza, setSelectedPizza] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const [hideHeader, setHideHeader] = useState(false)



  // Admin features removed: rely only on default sections (currently empty)
  useEffect(() => {
    setSections(getDefaultSectionsData())
  }, [])

  // Admin sync removed

  // Initialize activeTab from URL search params
  useEffect(() => {
    const tabFromUrl = searchParams.get('tab')
    if (tabFromUrl && allowedCategoryTabs.includes(tabFromUrl as any)) {
      setActiveTab(tabFromUrl)
    }
  }, [searchParams])

  // Function to update active tab and URL
  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab)

    // Update URL with new tab parameter
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', newTab)
    router.push(`/?${params.toString()}`, { scroll: false })
  }

  // Ensure header is always visible on page load and refresh
  useEffect(() => {
    setHideHeader(false)
    // Force header visibility on page load
    const header = document.querySelector('header')
    if (header) {
      header.classList.remove('hidden')
      header.style.transform = 'translateY(0)'
      header.style.opacity = '1'
      header.style.visibility = 'visible'
    }
  }, [])

  const { addItem } = useCartStore()
  const [selectedQuantity, setSelectedQuantity] = useState(1)

  // Router and navigation
  const pathname = typeof window !== 'undefined' ? window.location.pathname : ''

  useEffect(() => {
    // Trigger store info slide-in animation after a short delay
    const timer = setTimeout(() => {
      // Animation logic removed since showStoreInfo was unused
    }, 800)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  // New functions for the three buttons
  const handleStartOrder = () => {
    router.push('/menu')
  }

  const handleHoursClick = () => {
    setShowHoursPopup(true)
  }

  const handleContactClick = () => {
    setShowContactPopup(true)
  }


  // New state for popups
  const [showHoursPopup, setShowHoursPopup] = useState(false)
  const [showContactPopup, setShowContactPopup] = useState(false)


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
      console.error("âŒ Error adding drink:", error)
      toast.error("Failed to add item to cart")
    }
  }

  const handleAddItem = (item: any, quantity: number = 1) => {
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: quantity,
      // Use the calculated price from ItemModal if available, otherwise fall back to base price
      price: item.price || item.basePrice || 0,
    }
    addItem(cartItem)
    toast.success(`${item.name} added to cart!`)
  }

  const handleAddPizzaSlice = (item: any, quantity: number = 1) => {
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: quantity,
      // Use the calculated price from ItemModal if available, otherwise fall back to base price
      price: item.price || item.basePrice || 0,
    }
    addItem(cartItem)
    toast.success(`${item.name} added to cart!`)
  }

  const handleAddPizza = (item: any, quantity: number = 1) => {
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: quantity,
      // Use the calculated price from ItemModal if available, otherwise fall back to base price
      price: item.price || item.basePrice || 0,
    }
    addItem(cartItem)
    toast.success(`${item.name} added to cart!`)
  }

  const handleAddCalzoneToCart = (item: any, quantity: number = 1) => {
    const cartItem = {
      ...item,
      id: Date.now(),
      quantity: quantity,
      // Use the calculated price from ItemModal if available, otherwise fall back to base price
      price: item.price || item.basePrice || 0,
    }
    addItem(cartItem)
    toast.success(`${item.name} added to cart!`)
  }

  // Normalize arbitrary price/name shapes before sending into modal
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
    const category = typeof item?.category === 'object' ? String(item?.category?.value ?? '') : String(item?.category ?? '')
    const type = typeof item?.type === 'object' ? String(item?.type?.value ?? '') : String(item?.type ?? '')
    const sizes = Array.isArray(item.sizes) ? item.sizes.map((s: any) => ({
      ...s,
      name: typeof s?.name === 'object' ? String(s?.name?.name ?? '') : String(s?.name ?? ''),
      price: toPriceNumber(s?.price)
    })) : item.sizes
    const flavors = Array.isArray(item.flavors) ? item.flavors.map((f: any) => ({
      ...f,
      name: typeof f?.name === 'object' ? String(f?.name?.name ?? '') : String(f?.name ?? ''),
      price: toPriceNumber(f?.price)
    })) : item.flavors
    const availableToppings = Array.isArray(item.availableToppings) ? item.availableToppings.map((t: any) => {
      if (typeof t === 'string') return t
      if (t && typeof t === 'object') {
        const prices = t.prices && typeof t.prices === 'object'
          ? Object.fromEntries(Object.entries(t.prices).map(([k, v]) => [k, toPriceNumber(v)]))
          : undefined
        return { ...t, name: typeof t.name === 'object' ? String(t.name?.name ?? '') : String(t.name ?? ''), prices }
      }
      return String(t)
    }) : item.availableToppings

    const availableExtras = Array.isArray(item.availableExtras) ? item.availableExtras.map((e: any) => {
      if (typeof e === 'string') return e
      if (e && typeof e === 'object' && !('prices' in e)) {
        return { ...e, price: toPriceNumber(e.price) }
      }
      return e
    }) : item.availableExtras
    return {
      ...item,
      name,
      description,
      basePrice,
      image,
      category,
      type,
      sizes,
      flavors,
      availableToppings,
      availableExtras,
      // Premium options - preserve all premium fields
      premiumCrust: item.premiumCrust,
      premiumCrustSizes: item.premiumCrustSizes,
      premiumCrustOptions: item.premiumCrustOptions,
      premiumCheese: item.premiumCheese,
      premiumCheeseSizes: item.premiumCheeseSizes,
      premiumCheeseOptions: item.premiumCheeseOptions,
      premiumSauce: item.premiumSauce,
      premiumSauceSizes: item.premiumSauceSizes,
      premiumSauceOptions: item.premiumSauceOptions,
      premiumToppings: item.premiumToppings,
      premiumToppingsSizes: item.premiumToppingsSizes,
      premiumToppingsOptions: item.premiumToppingsOptions,
      premiumExtras: item.premiumExtras,
      premiumExtrasSizes: item.premiumExtrasSizes,
      premiumExtrasOptions: item.premiumExtrasOptions,
    }
  }

  const openPizzaModal = (pizza: any) => {
    setSelectedPizza(sanitizeItemForModal(pizza))
    setIsModalOpen(true)
    setHideHeader(true)
  }


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (showHoursPopup) setShowHoursPopup(false);
        if (showContactPopup) setShowContactPopup(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showHoursPopup, showContactPopup]);

  const isMobile = useIsMobile()



  const filteredSections: CategorySection[] = sections.map(s => ({
    ...s,
    items: (s.items || []).filter((item: any) => item.name?.toLowerCase().includes(searchTerm.toLowerCase()))
  }))

  const sectionsWithActions = filteredSections.map(s => {
    const safeItems = (s.items || []).map((it: any) => ({
      ...it,
      name: typeof it?.name === 'object' ? String(it?.name?.name ?? '') : String(it?.name ?? ''),
      description: typeof it?.description === 'object' ? String(it?.description?.text ?? '') : String(it?.description ?? ''),
      type: typeof it?.type === 'object' ? String(it?.type?.value ?? '') : String(it?.type ?? ''),
      priceText: String((() => {
        try { return getMenuDisplayPrice(it) } catch { return '$0.00' }
      })()),
    }))
    return {
      ...s,
      items: safeItems,
      action: createCategoryAction(s.key, {
        onOpenModal: openPizzaModal,
        onAddDrink: handleAddDrink,
        onAddItem: handleAddItem
      })
    }
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Hidden when modal is open */}
      <Header 
        hideHeader={hideHeader} 
        onLogoClick={() => setActiveTab("pizza")}
        onCartClick={() => setActiveTab("pizza")}
      />

      {/* Hero Banner */}
      <section className="hero-section">
        <video
          className="absolute inset-0 w-full h-full object-cover z-1"
          src="https://videos.pexels.com/video-files/3196001/3196001-uhd_2560_1440_25fps.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-content">
          {/* Hero Logo */}
          <div className="mb-6 flex justify-center">
            <LogoImage
              src={imageConfig.logo.main}
              alt="Pizza Hub Logo"
              width={320}
              height={140}
              className="hero-logo"
              priority={true}
            />
          </div>
          <h1 className="hero-title">
           Pizza Hub
          </h1>
          <h2 className="hero-location">
            Fremont
          </h2>
          {/* <h2 className="hero-subtitle">
             THE FIRST AND ONLY HALAL PIZZERIA IN THE BAY!
          </h2> */}
          <p className="hero-description">
          First and only halal pizzeria in the Bay!
          </p>
          <div className="hero-buttons">
            <Button
              onClick={handleStartOrder}
              className="hero-button primary"
            >
              ORDER NOW
            </Button>

            <div className="hero-buttons-row">
              <Button
                onClick={handleHoursClick}
                className="hero-button outline row"
              >
                Hours
              </Button>
              <Link href="/about">
                <Button
                  className="hero-button outline row"
                >
                  About us
                </Button>
              </Link>
              <Button
                onClick={handleContactClick}
                className="hero-button outline row"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Carousel - directly after hero */}
      <section className="featured-section">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h3 className="text-lg sm:text-xl font-semibold">Featured</h3>
            <Button variant="outline" size="sm" className="view-menu-btn" onClick={handleStartOrder}>
              View menu
            </Button>
          </div>

          {/* Horizontal scroll of featured items */}
          <div className="relative">
            <div id="featured-scroller" className="featured-scroller">
              {(sectionsWithActions.find(s => s.key === 'pizza')?.items || []).map((item: any) => (
                <div key={`feat-${item.id}`} className="featured-card" onClick={() => sectionsWithActions.find(s => s.key === 'pizza')?.action(item)}>
                  <img src={item.image || "/images/placeholders/default-food.jpeg"} alt={String(item?.name ?? '')} className="featured-image" />
                  <div className="featured-meta">
                    <div className="featured-name">{String(item?.name ?? '')}</div>
                    <div className="featured-price">{String(item?.priceText ?? getMenuDisplayPrice(item))}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <button aria-label="Previous" className="featured-nav left" onClick={() => {
              const el = document.getElementById('featured-scroller')
              if (el) el.scrollBy({ left: -320, behavior: 'smooth' })
            }}>‹</button>
            <button aria-label="Next" className="featured-nav right" onClick={() => {
              const el = document.getElementById('featured-scroller')
              if (el) el.scrollBy({ left: 320, behavior: 'smooth' })
            }}>›</button>
          </div>
        </div>
      </section>

      {/* Modern Highlights Section */
      }
      <section className="modern-highlights">
        <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-12 space-y-12">
          {/* Row 1 */}
          <div className="mh-row">
            <div className="mh-copy copy-offset-left">
              <h4 className="mh-title">Specialty Homemade Pasta</h4>
              <p className="mh-text">Freshly made flavors with creamy or zesty sauces. Perfect for a cozy night or catering pans for your next event.</p>
            </div>
            <div className="mh-media">
              <img src="/images/menu/pasta/Spaghetti with Meat Ball.jpg" alt="Pasta" className="mh-image" />
            </div>
          </div>

          {/* Row 2 */}
          <div className="mh-row reverse">
            <div className="mh-media">
              <img src="/images/menu/pizza/Combination Pizza.jpg" alt="Pizza" className="mh-image" />
            </div>
            <div className="mh-copy copy-offset-left">
              <h4 className="mh-title">NY‑Style Pizzas and Tempting Desserts</h4>
              <p className="mh-text">Hand‑tossed pies with generous toppings. Finish with cheesecake or tiramisu.</p>
            </div>
          </div>

          {/* Wide Banner */}
          <div className="mh-banner">
            <img src="/images/menu/appetizers/Potato Skin.jpg" alt="Sides and Sandwiches" className="mh-banner-image" />
            <div className="mh-overlay">
              <h5 className="mh-overlay-title">Explore Our Delectable Sides and Sandwiches</h5>
              <p className="mh-overlay-text">From cheesy breads to hearty sandwiches, the perfect pairing for any pizza.</p>
              <Button size="sm" className="mh-overlay-btn" onClick={() => router.push('/menu?tab=subs')}>Browse Sandwiches</Button>
            </div>
          </div>
        </div>
      </section>


      {/* Extended Highlights Section */}
      <section className="extended-highlights">
        <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-12 space-y-12">
          {/* Calzones */}
          <div className="xh-row">
            <div className="xh-media">
              <img src="/images/menu/calzone/All Meat Calzone.jpg" alt="Calzones" className="xh-image" />
            </div>
            <div className="xh-copy">
              <h4 className="xh-title">Experience the Best Calzones</h4>
              <p className="xh-text">Golden crust, gooey cheese, and your favorite fillings sealed inside. Customize yours or pick one of our favorites.</p>
            </div>
          </div>

          {/* Salads */}
          <div className="xh-row reverse">
            <div className="xh-copy copy-offset-left">
              <h4 className="xh-title">Scrumptious Salad Selection</h4>
              <p className="xh-text">Crisp greens, bold toppings, and dressings to match. A fresh companion to your pizza or a meal on its own.</p>
            </div>
            <div className="xh-media">
              <img src="/images/menu/salads/Greek Salad.jpg" alt="Salads" className="xh-image" />
            </div>
          </div>

          {/* Awards / Interior */}
          <div className="xh-row">
            <div className="xh-media">
              <img src="/images/AboutUs/about3.jpg" alt="Awards" className="xh-image" />
            </div>
            <div className="xh-copy">
              <h4 className="xh-title">Your Pizza Awaits</h4>
              <p className="xh-text">Visit our welcoming space or order online for pickup and delivery. Consistent quality, friendly service, every time.</p>
            </div>
          </div>

          {/* Destination / Storefront */}
          <div className="xh-row reverse">
            <div className="xh-copy copy-offset-left">
              <h4 className="xh-title">Your Destination for Deliciousness</h4>
              <p className="xh-text">Conveniently located with ample parking. Swing by, say hello, and grab your favorites hot and fresh.</p>
            </div>
            <div className="xh-media">
              <img src="/images/placeholders/store-image.jpg" alt="Storefront" className="xh-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-10">
          <div className="testimonials-card">
            <h4 className="testimonials-title">What our guests are saying</h4>
            <div className="testimonials-grid">
              {[{name:'N. K.',text:'Incredible pizza and friendly staff! The crust is perfectly crisp with a chewy center. Will be back soon.'},{name:'Linda S.',text:'Best halal pizza around. Plenty of toppings and generous portions. Family favorite!'},{name:'Sami R.',text:'Loved the calzone. Fresh ingredients and fast service. Highly recommend.'}].map((r,idx)=> (
                <div className="review" key={`rev-${idx}`}>
                  <div className="stars">★★★★★</div>
                  <p className="review-text">{r.text}</p>
                  <div className="reviewer">— {r.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Featured Carousel */}
      {/* Moved above - kept here intentionally removed */}



      {/* Search */}
      <section className="py-3 sm:py-4 border-b">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <Input
              type="search"
              placeholder="Search for menu items"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-md"
            />

          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu-section" className="py-0 sm:py-6">
        <div className="container mx-auto px-1 sm:px-4">
          <div className="w-full max-w-full mx-auto">
            <div className="flex justify-center mb-1 sm:mb-6">
              <div className="grid w-full grid-cols-5 md:grid-cols-5 lg:grid-cols-10 gap-1 sm:gap-2 max-w-6xl mx-auto">
                {sections.filter(sec => sec.items && sec.items.length > 0).map(sec => (
                  <Button
                    key={sec.key}
                    variant={activeTab === sec.key ? "default" : "outline"}
                    onClick={() => router.push(`/menu?tab=${sec.key}`)}
                    className="text-xs md:text-sm w-full h-10 flex items-center justify-center px-0 border-gray-200 hover:border-gray-300"
                  >
                    {sec.title}
                  </Button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pizza Modal - Using ItemModal Component */}
      {isModalOpen && selectedPizza && (
        <ItemModal
          selectedItem={selectedPizza}
          onAddToCart={(item, quantity) => {
            if (item.category === "pizza-slice") {
              handleAddPizzaSlice(item, quantity)
            } else if (item.category === "pizza") {
              handleAddPizza(item, quantity)
            } else if (item.category === "calzone") {
              handleAddCalzoneToCart(item, quantity)
            } else {
              handleAddItem(item, quantity)
            }
          }}
          onClose={() => {
            setIsModalOpen(false)
            setHideHeader(false)
          }}
        />
      )}

      {/* All inline modal code removed - now using ItemModal component above */}

      {/* Popup Modals */}
      <PopupModal
        type="hours"
        isOpen={showHoursPopup}
        onClose={() => setShowHoursPopup(false)}
      />
      <PopupModal
        type="contact"
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
      />

      {/* AI Button Component */}
      <AIButton isModalOpen={isModalOpen} />



    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white"></div>}>
      <HomePageContent />
    </Suspense>
  );
}
