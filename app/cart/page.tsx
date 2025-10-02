"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Plus, Minus, Trash2, ShoppingCart, Filter, Edit, MapPin, Clock, Calendar, ChevronDown } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { LogoImage } from "@/components/ui/logo-image"
import { useCartStore } from "@/lib/store"
import { useIsMobile } from "@/components/ui/use-mobile"
import { useRouter } from "next/navigation"
import { VoiceBitAPI } from "@/lib/voicebit-api"
import ItemModal from "@/components/ItemModal"
import { 
  defaultPizzas, 
  defaultSalads, 
  defaultSubs, 
  defaultPasta, 
  defaultwings, 
  defaultDesserts, 
  defaultCalzone, 
  defaultAppetizers, 
  defaultDrinks, 
  defaultSlidesItems 
} from "@/lib/products-data"
import {
  isRestaurantOpen,
  getRestaurantStatus,
  getNextOpeningTime,
  getAvailableTimeSlotsFiltered,
  isASAPAvailable,
  isWithin30MinutesOfClosing,
  getMinutesUntilClosing,
  restaurantHours,
  testTimeSlotGeneration
} from "@/lib/restaurant-config"

// Removed unused demo constants

const toppingPricing = {
  "Slice": 0.75,
  "Small/12 inch": 1.59,
  "Medium/14 inch": 1.59,
  "Large/16 inch": 1.59,
  "Extra Large/18 inch": 1.59,
  "King Kong/24 inch": 1.59,
}

const freshMozzarellaPricing = {
  "Small/12 inch": 4.00,
  "Medium/14 inch": 4.00,
  "Large/16 inch": 6.00,
  "Extra Large/18 inch": 6.00
}

// Cheese pricing for premium options
const cheesePricing = {
  "Vegan Cheese": { small: 2.00, medium: 2.00, large: 3.00, xlarge: 3.00 }
}

type Coupon = {
  code: string;
  discount: number;
  type: "fixed" | "percentage";
  minOrder: number;
  description: string;
  category: string;
  size?: string;
  pickupOnly?: boolean;
  deliveryOnly?: boolean;
}

const availableCoupons: Coupon[] = [
  // Discount Coupons
  { code: "2OFF", discount: 2, type: "fixed", minOrder: 0, description: "$2 off for 14\" medium pizza only", category: "pizza", size: "Medium/14 inch" },
  { code: "3OFF", discount: 3, type: "fixed", minOrder: 0, description: "$3 off for 16\" large pizza only", category: "pizza", size: "Large/16 inch" },
  { code: "4OFF", discount: 4, type: "fixed", minOrder: 0, description: "$4 off for 18\" x-extra large pizza", category: "pizza", size: "Extra Large/18 inch" },
  { code: "15OFF", discount: 15, type: "percentage", minOrder: 50, description: "15% off on order of $50 or more", category: "general" },
  { code: "10OFF", discount: 10, type: "percentage", minOrder: 0, description: "10% off on first time delivery order", category: "delivery", deliveryOnly: true },

  // Legacy Coupons (keeping for backward compatibility)
  // { code: "MEDIUM2OFF", discount: 2, type: "fixed", minOrder: 0, description: "$2 OFF 14\" Medium Pizza", category: "pizza", size: "Medium/14 inch" },
  // { code: "LARGE3OFF", discount: 3, type: "fixed", minOrder: 0, description: "$3 OFF 16\" Large Pizza", category: "pizza", size: "Large/16 inch" },
  // { code: "XLARGE4OFF", discount: 4, type: "fixed", minOrder: 0, description: "$4 OFF 18\" X-Large Pizza", category: "pizza", size: "Extra Large/18 inch" },
  // { code: "2MEDPIZZA", discount: 43.95, type: "fixed", minOrder: 0, description: "2 Med. 14\" Pizzas - 1 Specialty • 1 Cheese", category: "combo", items: ["specialty", "cheese"], size: "Medium/14 inch" },
  // { code: "2LGPIZZA", discount: 49.95, type: "fixed", minOrder: 0, description: "2 Lg. 16\" Pizzas - 1 Specialty • 1 Cheese", category: "combo", items: ["specialty", "cheese"], size: "Large/16 inch" },
  // { code: "SAVE15PERCENT", discount: 15, type: "percentage", minOrder: 50, description: "15% OFF on Order of $50 or more", category: "general" },

  // Pickup Discount Coupons
  // { code: "PICKUPLG", discount: 24.95, type: "fixed", minOrder: 0, description: "Large 16\" Pizza with 2 Toppings - Pickup Only", category: "pickup", size: "Large/16 inch", pickupOnly: true },
  // { code: "PICKUPXL", discount: 27.95, type: "fixed", minOrder: 0, description: "X-Large 18\" Pizza with 2 Toppings - Pickup Only", category: "pickup", size: "Extra Large/18 inch", pickupOnly: true }
]

export default function CartPage() {
  const { items, updateQuantity, removeItem, updateItem, clearCart, getFilteredItems, getTotalPrice } = useCartStore()
  const [filter, setFilter] = useState("all")
  const [editingItem, setEditingItem] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  // Customer information and delivery
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [deliveryMethod, setDeliveryMethod] = useState("pickup")
  const [pickupTime, setPickupTime] = useState("asap")
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)
  const [couponError, setCouponError] = useState("")

  // Restaurant status and scheduling
  const [restaurantStatus, setRestaurantStatus] = useState({ isOpen: true, message: "" })
  const [nextOpeningTime, setNextOpeningTime] = useState({ day: "", time: "", message: "" })
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    // Initialize with today's date, but we'll adjust based on restaurant status
    const today = new Date();
    return today;
  })
  const [selectedTime, setSelectedTime] = useState("")
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>([])
  const [asapAvailable, setAsapAvailable] = useState(true)
  const [isClosingSoon, setIsClosingSoon] = useState(false)
  const [minutesUntilClosing, setMinutesUntilClosing] = useState(0)

  // ItemModal state management
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPizza, setSelectedPizza] = useState<any>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedFlavor, setSelectedFlavor] = useState<string | null>(null)
  const [selectedSauce, setSelectedSauce] = useState<string | null>(null)
  const [selectedCrust, setSelectedCrust] = useState<string | null>(null)
  const [selectedCheese, setSelectedCheese] = useState<string | null>(null)
  const [selectedPreparation, setSelectedPreparation] = useState<string | null>(null)
  const [selectedCookingStyle, setSelectedCookingStyle] = useState<string | null>(null)
  const [selectedToppings, setSelectedToppings] = useState<string[]>([])
  const [toppingApplication, setToppingApplication] = useState<{ [key: string]: 'left' | 'right' | 'whole' }>({})
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [selectedDressing, setSelectedDressing] = useState<string | null>(null)
  const [selectedQuantity, setSelectedQuantity] = useState(1)

  const filteredItems = getFilteredItems(filter)
  const subtotal = getTotalPrice() || 0


  // Set mounted to true after component mounts to prevent hydration errors
  useEffect(() => {
    setMounted(true)
  }, [])

  // Helper function to format date for input
  const formatDateForInput = (date: Date) => {
    // Create date in Pacific timezone to avoid timezone conversion issues
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Check restaurant status on component mount and when pickup time changes
  useEffect(() => {
    const status = getRestaurantStatus()
    setRestaurantStatus(status)
    const nextOpening = getNextOpeningTime()
    setNextOpeningTime(nextOpening)

    // Check if ASAP is available
    const asapAvailable = isASAPAvailable()
    setAsapAvailable(asapAvailable)


    // If restaurant is closed, default to schedule for later
    if (!status.isOpen && pickupTime === "asap") {
      setPickupTime("schedule")
    }
  }, [pickupTime])

  // Handle delivery method changes
  useEffect(() => {
    // If delivery is selected, force pickup time to "asap" (delivery doesn't support scheduling)
    if (deliveryMethod === "delivery") {
      setPickupTime("asap")
    }
    // If ASAP is not available and pickup is selected, default to schedule
    else if (!asapAvailable && deliveryMethod === "pickup") {
      setPickupTime("schedule")
    }
  }, [deliveryMethod, asapAvailable])

  // Handle restaurant status changes
  useEffect(() => {
    const status = getRestaurantStatus()
    setRestaurantStatus(status)
    const nextOpening = getNextOpeningTime()
    setNextOpeningTime(nextOpening)

    // Check if ASAP is available
    const asapAvailable = isASAPAvailable()
    setAsapAvailable(asapAvailable)

    // Check if restaurant is closing soon
    const closingSoon = isWithin30MinutesOfClosing()
    setIsClosingSoon(closingSoon)
    setMinutesUntilClosing(getMinutesUntilClosing())

    // Always force pickup method since delivery is not available
    setDeliveryMethod("pickup")

    // If ASAP is not available, force schedule time
    if (!asapAvailable) {
      setPickupTime("schedule")

      // If restaurant is closed, default to the next open day; otherwise use today
      if (!status.isOpen) {
        // Find the next date matching nextOpening.day
        const now = new Date()
        // Build up to 7 days ahead to find the matching weekday
        let nextDate = new Date(now)
        for (let i = 0; i < 7; i++) {
          const candidate = new Date(now)
          candidate.setDate(now.getDate() + i)
          const weekday = candidate.toLocaleDateString('en-US', { weekday: 'long' })
          if (weekday === nextOpening.day) {
            nextDate = candidate
            break
          }
        }
        setSelectedDate(nextDate)
        // Clear any previously selected time; it will default to the first slot (opening time)
        setSelectedTime("")
      } else {
        const today = new Date()
        setSelectedDate(today)
      }
    }
  }, [])

  // Update available time slots when date changes
  useEffect(() => {
    if (pickupTime === "schedule") {
      const slots = getAvailableTimeSlotsFiltered(selectedDate)

      setAvailableTimeSlots(slots)

      // Only set default time if no time is currently selected
      if (slots.length > 0 && !selectedTime) {
        setSelectedTime(slots[0])
      } else if (slots.length === 0) {
        // If no slots available, clear the selected time
        setSelectedTime("")
      }
    }
  }, [selectedDate, pickupTime, restaurantStatus.isOpen])

  // Update closing status every minute
  useEffect(() => {
    const updateClosingStatus = () => {
      const closingSoon = isWithin30MinutesOfClosing()
      setIsClosingSoon(closingSoon)
      setMinutesUntilClosing(getMinutesUntilClosing())
    }

    // Update immediately
    updateClosingStatus()

    // Update every minute
    const interval = setInterval(updateClosingStatus, 60000)

    return () => clearInterval(interval)
  }, [])

  // Set default time when switching to schedule mode
  useEffect(() => {
    if (pickupTime === "schedule" && availableTimeSlots.length > 0 && !selectedTime) {
      setSelectedTime(availableTimeSlots[0])
    }
  }, [pickupTime, availableTimeSlots])



  // Calculate coupon discount
  const couponDiscount = appliedCoupon ?
    (appliedCoupon.type === "percentage" ?
      (subtotal * appliedCoupon.discount / 100) :
      (appliedCoupon.type === "fixed" ?
        (appliedCoupon.category === "pizza" && appliedCoupon.size ?
          // For pizza size-specific coupons, count how many qualifying pizzas are in cart
          filteredItems.filter(item =>
            item.category === "pizza" && item.size === appliedCoupon.size
          ).length * appliedCoupon.discount :
          appliedCoupon.discount
        ) : 0
      )
    ) : 0

  const subtotalAfterDiscount = subtotal - couponDiscount
  const tax = (subtotalAfterDiscount || 0) * 0.1025
  const total = subtotalAfterDiscount + tax

  const handleApplyCoupon = () => {
    const coupon = availableCoupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase())

    if (!coupon) {
      setCouponError("Invalid coupon code")
      setAppliedCoupon(null)
      return
    }

    if (subtotal < coupon.minOrder) {
      setCouponError(`Minimum order of $${coupon.minOrder} required`)
      setAppliedCoupon(null)
      return
    }

    // Check if pickup-only coupon is being used for delivery
    if (coupon.pickupOnly && deliveryMethod === "delivery") {
      setCouponError("This coupon is only valid for pickup orders")
      setAppliedCoupon(null)
      return
    }

    // Check if delivery-only coupon is being used for pickup
    if (coupon.deliveryOnly && deliveryMethod === "pickup") {
      setCouponError("This coupon is only valid for delivery orders")
      setAppliedCoupon(null)
      return
    }

    // Validate pizza size-specific coupons
    if (coupon.category === "pizza" && coupon.size) {
      const hasValidPizza = filteredItems.some(item =>
        item.category === "pizza" && item.size === coupon.size
      )

      if (!hasValidPizza) {
        const sizeName =
          coupon.size.includes("Extra Large") ? "18\" extra large" :
            coupon.size.includes("Medium") ? "14\" medium" :
              coupon.size.includes("Large") ? "16\" large" : coupon.size
        setCouponError(`This coupon requires a ${sizeName} pizza in your cart`)
        setAppliedCoupon(null)
        return
      }
    }

    setAppliedCoupon(coupon)
    setCouponError("")
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode("")
    setCouponError("")
  }

  const handleCalendarClick = () => {
    // Optional: Handle calendar click if needed
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Create date directly from input value to avoid timezone issues
    const [year, month, day] = e.target.value.split('-').map(Number);
    const newSelectedDate = new Date(year, month - 1, day);

    setSelectedDate(newSelectedDate);
    // Clear the selected time when date changes so user can choose a new time
    setSelectedTime("");
  }

  const handleProceedToCheckout = async () => {
    try {
      // Check if restaurant is within 30 minutes of closing
      if (isWithin30MinutesOfClosing()) {
        const minutesUntilClosing = getMinutesUntilClosing()
        toast.error(`Sorry, we're no longer accepting orders. We close in ${minutesUntilClosing} minutes.`)
        return
      }

      // Validate required fields
      if (!customerName.trim()) {
        toast.error("Please enter your full name")
        return
      }

      if (!customerPhone.trim()) {
        toast.error("Please enter your phone number")
        return
      }

      // Show loading state
      toast.loading("Creating your order...")

      // Format pickup time notes
      let pickupTimeNotes = ""
      if (pickupTime === "asap") {
        pickupTimeNotes = "Pickup ASAP"
      } else if (pickupTime === "schedule" && selectedDate && selectedTime) {
        const formattedDate = selectedDate.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
        pickupTimeNotes = `Pickup at ${selectedTime} on ${formattedDate}`
      }

      // Combine all notes
      const allNotes = [
        pickupTimeNotes,
        appliedCoupon ? `Coupon applied: ${appliedCoupon.code}` : null
      ].filter(Boolean).join(" | ")

      // Prepare order data
      const orderData = {
        customerName,
        customerPhone,
        items: filteredItems,
        deliveryMethod: "pickup" as const,
        pickupTime: pickupTime as "asap" | "schedule",
        scheduledDate: pickupTime === "schedule" ? selectedDate.toISOString().split('T')[0] : undefined,
        scheduledTime: pickupTime === "schedule" ? selectedTime : undefined,
        subtotal: subtotalAfterDiscount,
        tax,
        total,
        notes: allNotes
      }


      // Submit order to VoiceBit
      const result = await VoiceBitAPI.submitOrder(orderData)

      // Clear loading toast
      toast.dismiss()

      if (result.success && result.orderId) {
        // Clear the cart
        clearCart()

        // Show success message
        toast.success("Order created successfully!")

        // Navigate to VoiceBit checkout page
        const checkoutUrl = result.checkoutUrl || `${process.env.NEXT_PUBLIC_VOICEBIT_CHECKOUT_URL}/${result.orderId}`

        window.location.href = checkoutUrl
      } else {
        toast.error("Failed to create order. Please try again.")
      }

    } catch (error) {
      console.error("Error creating order:", error)
      toast.dismiss()

      if (error instanceof Error) {
        toast.error(`Failed to create order: ${error.message}`)
      } else {
        toast.error("Failed to create order. Please try again.")
      }

    }
  }

  // Helper function to get original product data from the products-data file
  const getOriginalProductData = (item: any) => {
    // Combine all product arrays
    const allProducts = [
      ...defaultPizzas,
      ...defaultSalads,
      ...defaultSubs,
      ...defaultPasta,
      ...defaultwings,
      ...defaultDesserts,
      ...defaultCalzone,
      ...defaultAppetizers,
      ...defaultDrinks,
      ...defaultSlidesItems
    ]

    // Find the product by name and category
    const productName = item.name.replace(/ - .*$/, '') // Remove flavor suffix if present
    const foundProduct = allProducts.find(product => 
      product.name === productName && product.category === item.category
    )

    if (foundProduct) {
      return foundProduct
    }

    // If not found, return the item as is (for custom items)
    return item
  }

  const handleEditItem = (item: any) => {
    // Get the original product data with full structure
    const originalProductData = getOriginalProductData(item)

    // Merge admin presets (including premium options) with current cart selections
    const mergedForEdit = { ...originalProductData, ...item }
    setEditingItem(mergedForEdit)
    setSelectedPizza(originalProductData)

    // Pre-populate all the values from the existing item
    setSelectedSize(item.size || null)
    setSelectedFlavor(item.flavor || null)
    setSelectedSauce(item.sauce || null)
    setSelectedCrust(item.crust || null)

    // Set default cheese for all pizzas
    setSelectedCheese(item.cheese || "Shredded Mozzarella")
    setSelectedPreparation(item.preparation || null)
    setSelectedCookingStyle(item.cookingStyle || null)
    setSelectedToppings(item.toppings || [])
    setSelectedExtras(item.extras || [])
    setSpecialInstructions(item.specialInstructions || "")
    setSelectedDressing(item.dressing || null)
    setSelectedQuantity(item.quantity || 1)

    // Set topping applications if they exist
    if (item.toppingApplication) {
      setToppingApplication(item.toppingApplication)
    } else {
      // Default all toppings to 'whole' if no application specified
      const defaultApplications: { [key: string]: 'left' | 'right' | 'whole' } = {}
      if (item.toppings) {
        item.toppings.forEach((topping: string) => {
          defaultApplications[topping] = 'whole'
        })
      }
      setToppingApplication(defaultApplications)
    }

    // Open the modal
    setIsModalOpen(true)

  }

  const handleSaveEdit = (updatedItem: any) => {

    if (!editingItem) {
      return
    }

    // Update the item with the new data from the modal
    const updatedItemData = {
      ...updatedItem,
      id: editingItem.id, // Preserve the original ID
    }

    updateItem(editingItem.id, updatedItemData)

    // Close modal and reset states
    setIsModalOpen(false)
    setEditingItem(null)
    setSelectedPizza(null)
    setSelectedSize(null)
    setSelectedFlavor(null)
    setSelectedSauce(null)
    setSelectedCrust(null)
    setSelectedCheese(null)
    setSelectedPreparation(null)
    setSelectedCookingStyle(null)
    setSelectedToppings([])
    setSelectedExtras([])
    setSpecialInstructions("")
    setSelectedDressing(null)
    setSelectedQuantity(1)
    setToppingApplication({})

    // Show success message
    toast.success("Item updated successfully!")
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingItem(null)
    setSelectedPizza(null)
    setSelectedSize(null)
    setSelectedFlavor(null)
    setSelectedSauce(null)
    setSelectedCrust(null)
    setSelectedCheese(null)
    setSelectedPreparation(null)
    setSelectedCookingStyle(null)
    setSelectedToppings([])
    setSelectedExtras([])
    setSpecialInstructions("")
    setSelectedDressing(null)
    setSelectedQuantity(1)
    setToppingApplication({})
  }

  // Helper functions for ItemModal
  const handleToppingToggle = (topping: string) => {
    setSelectedToppings(prev =>
      prev.includes(topping)
        ? prev.filter(t => t !== topping)
        : [...prev, topping]
    )
  }

  const handleToppingApplication = (topping: string, application: 'left' | 'right' | 'whole') => {
    setToppingApplication(prev => ({
      ...prev,
      [topping]: application
    }))
  }

  const handleExtraToggle = (extra: string) => {
    setSelectedExtras(prev =>
      prev.includes(extra)
        ? prev.filter(e => e !== extra)
        : [...prev, extra]
    )
  }

  const isPizza = () => selectedPizza?.category === "pizza"
  const isPizzaSlice = () => selectedPizza?.category === "pizza-slice"
  const isBuildYourOwnOrSpecialty = () => selectedPizza?.category === "pizza"
  const isSpecialtyPizza = () => {
    const specialtyPizzas = [
      "White Truffle Pizza",
      "Meat Lover's Pizza",
      "Combination Pizza",
      "Greek Supreme Pizza",
      "Garlic Chicken Pizza",
      "New York Margherita Pizza",
      "New York White Pizza",
      "Barbeque Chicken Pizza",
      "Hawaiian Pizza",
      "Pesto Chicken Pizza",
      "Ray's Special",
      "Vegetarian Pizza"
    ]
    return selectedPizza?.name && specialtyPizzas.includes(selectedPizza.name)
  }
  const isCalzone = () => selectedPizza?.category === "calzone"
  const isSalad = () => selectedPizza?.category === "salad"
  const isAppetizer = () => selectedPizza?.category === "appetizer"
  const isGyro = () => selectedPizza?.category === "gyro"
  const isPasta = () => selectedPizza?.category === "pasta"
  const isSub = () => selectedPizza?.category === "sub"

  // (Removed unused local calculateTotalPrice; ItemModal centrally computes prices via lib helpers.)

  // Dummy functions for ItemModal (not used in edit mode)
  const handleAddPizzaSlice = () => { }
  const handleAddPizza = () => { }
  const handleAddItem = () => { }
  const handleAddCalzoneToCart = () => { }

  const getFilterBadgeColor = (filterType: string) => {
    switch (filterType) {
      case "veg":
        return "bg-green-500"
      case "non-veg":
        return "bg-red-500"
      case "pizza":
        return "bg-orange-500"
      case "combo":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  const isMobile = useIsMobile()
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0)
  const router = useRouter()
  
  // Compute min selectable date: today if open; next open day if closed
  const getDateForWeekday = (weekday: string) => {
    const now = new Date()
    for (let i = 0; i < 7; i++) {
      const candidate = new Date(now)
      candidate.setDate(now.getDate() + i)
      const dayName = candidate.toLocaleDateString('en-US', { weekday: 'long' })
      if (dayName === weekday) return candidate
    }
    return now
  }
  const minDateForPicker = restaurantStatus.isOpen ? new Date() : getDateForWeekday(nextOpeningTime.day)


  // Helper function to format toppings with their application
  const formatToppings = (toppings: string[], toppingApplication: { [key: string]: 'left' | 'right' | 'whole' } = {}) => {
    if (!toppings || toppings.length === 0) return null

    return toppings.map(topping => {
      const application = toppingApplication[topping]
      if (application === 'left') {
        return `${topping} (L)`
      } else if (application === 'right') {
        return `${topping} (R)`
      } else if (application === 'whole') {
        return `${topping} (W)`
      }
      return topping
    }).join(", ")
  }

  // Helper function to check if a value is a default selection
  const isDefaultSelection = (value: string, type: 'sauce' | 'crust' | 'preparation' | 'cookingStyle') => {
    const defaults = {
      sauce: "House Mix Red Sauce",
      crust: "Regular",
      preparation: "Regular Cook",
      cookingStyle: "Regular Cook"
    }
    return value === defaults[type]
  }

  // Debug useEffect to monitor editingItem state
  useEffect(() => {

  }, [editingItem])



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modern Header */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-3 sm:px-4">
          {/* Mobile Layout */}
          <div className="flex items-center space-x-2 sm:hidden">
            <Link href="/">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/" className="cursor-pointer">
              <LogoImage
                src="/images/logo/OnePizza.webp"
                alt="Pizza Hub Logo"
                width={120}
                height={48}
                className="header-logo hover:scale-105 transition-transform duration-200"
                priority={true}
              />
            </Link>
          </div>

          {/* Desktop Layout */}
          <div className="hidden sm:flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            <div className="flex items-center flex-shrink-0">
              <Link href="/" className="cursor-pointer">
                <LogoImage
                  src="/images/logo/OnePizza.webp"
                  alt="Pizza Hub Logo"
                  width={120}
                  height={36}
                  className="header-logo hover:scale-105 transition-transform duration-200"
                  priority={true}
                />
              </Link>
            </div>
            <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600 min-w-0 flex-1">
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

          {/* Title - Center on mobile, right on desktop */}
          <div className="flex items-center justify-center sm:justify-end flex-1 sm:flex-none">
            <h1 className="text-lg font-bold text-gray-900 cart-header-title">Your Cart</h1>
          </div>
        </div>
      </header>

      <div className="px-4 py-6 max-w-2xl mx-auto cart-page-container pt-16">
        {/* Closing Soon Warning Banner: only while open and within 30 minutes */}
        {restaurantStatus.isOpen && isClosingSoon && (
          <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded-lg shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-orange-800">
                  Restaurant Closing Soon!
                </h3>
                <p className="text-sm text-orange-700 mt-1">
                  Please call the restaurant
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Closed Banner: only when restaurant is closed (not when closing soon) */}
        {(!restaurantStatus.isOpen && !isClosingSoon) && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zM9 7a1 1 0 112 0v3a1 1 0 01-.293.707l-2 2a1 1 0 11-1.414-1.414L9 9.586V7z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-blue-800">
                  Restaurant is closed
                </h3>
                <p className="text-sm text-blue-700 mt-1">
                   Tomorrow’s Opening Time: {nextOpeningTime.day} At {nextOpeningTime.time}
                </p>
              </div>
            </div>
          </div>
        )}

        {!mounted ? (
          <Card className="text-center py-12 bg-white border-gray-200">
            <CardContent>
              <div className="animate-pulse">
                <div className="h-16 w-16 mx-auto mb-4 bg-gray-200 rounded-full"></div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-6"></div>
                <div className="h-10 bg-gray-200 rounded w-32 mx-auto"></div>
              </div>
            </CardContent>
          </Card>
        ) : filteredItems.length === 0 ? (
          <Card className="text-center py-12 bg-white border-gray-200">
            <CardContent>
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h2 className="text-xl font-semibold mb-2 text-gray-900">
                {filter === "all" ? "Your cart is empty" : `No ${filter} items in cart`}
              </h2>
              <p className="text-gray-500 mb-6">
                {filter === "all"
                  ? "Add some delicious pizzas to get started!"
                  : `Add some ${filter} items to your cart!`}
              </p>
              <Link href="/">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">Browse Menu</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {/* Cart Items */}
            {filteredItems.map((item) => (
              <Card key={item.id} className="bg-white border-gray-200 shadow-sm cart-card">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <ImageWithFallback
                        src={item.image || "/images/logo/bap-livermore-logo.png"}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover w-20 h-20 flex-shrink-0"
                      />
                      {item.icon && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md border border-gray-200">
                          <span className="text-lg">{item.icon}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>

                          {item.size && <p className="text-sm text-gray-600 mt-1">Size: {item.size}</p>}
                          {item.toppings && item.toppings.length > 0 && (
                            <p className="text-sm text-gray-600">
                              Toppings: {formatToppings(item.toppings, item.toppingApplication)}
                            </p>
                          )}
                          {item.sauce && !isDefaultSelection(item.sauce, 'sauce') && (
                            <p className="text-sm text-gray-600">Sauce: {item.sauce}</p>
                          )}
                          {item.crust && (
                            <p className="text-sm text-gray-600">Crust: {item.crust}</p>
                          )}
                          {item.cheese && (() => {
                            // Define specialty pizzas that have default cheese
                            const specialtyPizzas = [
                              "White Truffle Pizza", "Meat Lover's Pizza", "Combination Pizza", "Greek Supreme Pizza",
                              "Garlic Chicken Pizza", "New York Margherita Pizza", "New York White Pizza",
                              "Barbeque Chicken Pizza", "Hawaiian Pizza", "Pesto Chicken Pizza", "Ray's Special", "Vegetarian Pizza"
                            ]
                            const isSpecialtyPizza = item.name && specialtyPizzas.includes(item.name)

                            // Define specialty pizzas that DON'T have cheese selection in UI
                            const pizzasWithoutCheeseSelection = [
                              "White Truffle Pizza", "New York White Pizza", "New York Margherita Pizza"
                            ]
                            const hasNoCheeseSelection = item.name && pizzasWithoutCheeseSelection.includes(item.name)

                            // Don't show cheese if the pizza doesn't have cheese selection in UI
                            if (hasNoCheeseSelection) {
                              return null
                            }

                            // For specialty pizzas, only show cheese if it's NOT the default (Shredded Mozzarella)
                            // For other pizzas, show any non-default cheese
                            if (isSpecialtyPizza) {
                              return item.cheese !== "Shredded Mozzarella" && (
                                <p className="text-sm text-gray-600">Base Cheese: {item.cheese}</p>
                              )
                            } else {
                              return item.cheese !== "Shredded Mozzarella" && (
                                <p className="text-sm text-gray-600">Base Cheese: {item.cheese}</p>
                              )
                            }
                          })()}
                          {item.cookingStyle && (
                            <p className="text-sm text-gray-600">Cooking Style: {item.cookingStyle}</p>
                          )}
                          {item.extras && item.extras.length > 0 && (
                            <p className="text-sm text-gray-600">Extras: {item.extras.join(", ")}</p>
                          )}
                          {item.flavor && (
                            <p className="text-sm text-gray-600">Flavor: {item.flavor}</p>
                          )}
                          {item.dressing && (
                            <p className="text-sm text-gray-600">Dressing: {item.dressing}</p>
                          )}
                          {item.specialInstructions && (
                            <p className="text-sm text-gray-600">
                              Instructions: {item.specialInstructions}
                            </p>
                          )}
                          {/* Premium Options */}
                          {item.selectedPremiumCrust && (
                            <p className="text-sm text-orange-600 font-medium">
                              Premium Crust: {item.selectedPremiumCrust}
                            </p>
                          )}
                          {item.selectedPremiumCheese && (
                            <p className="text-sm text-orange-600 font-medium">
                              Premium Cheese: {item.selectedPremiumCheese}
                            </p>
                          )}
                          {item.selectedPremiumSauce && (
                            <p className="text-sm text-orange-600 font-medium">
                              Premium Sauce: {item.selectedPremiumSauce}
                            </p>
                          )}
                          {item.selectedPremiumToppings && item.selectedPremiumToppings.length > 0 && (
                            <p className="text-sm text-orange-600 font-medium">
                              Premium Toppings: {item.selectedPremiumToppings.join(", ")}
                            </p>
                          )}
                          {item.selectedPremiumExtras && item.selectedPremiumExtras.length > 0 && (
                            <p className="text-sm text-orange-600 font-medium">
                              Premium Extras: {item.selectedPremiumExtras.join(", ")}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-gray-400 hover:text-gray-600"
                          onClick={() => {

                            handleEditItem(item)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 border-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200"
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          >
                            <Minus className="h-3 w-3 text-orange-600" />
                          </Button>
                          <span className="w-10 h-8 flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-lg text-sm font-bold text-orange-800 shadow-sm text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 border-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3 text-orange-600" />
                          </Button>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="font-semibold text-gray-900">${(((item.price || 0) * (item.quantity || 1)) || 0).toFixed(2)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* ItemModal for editing */}
            {isModalOpen && editingItem && (
              <ItemModal
                selectedItem={editingItem}
                isEditMode={true}
                onSaveEdit={handleSaveEdit}
                onAddToCart={() => { }} // Not used in edit mode
                onClose={handleCloseModal}
              />
            )}

            {/* Customer Information Section */}
            <Card className="bg-white border-gray-200 shadow-sm w-full min-w-full checkout-form-card cart-card">
              <CardContent className="p-4 sm:p-6 w-full">
                <div className="flex flex-col space-y-1.5 p-0 pb-4">
                  <div className="font-semibold tracking-tight flex items-center text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Customer Information
                  </div>
                </div>
                <div className="p-0 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerName" className="text-sm font-medium">
                        Full Name *
                      </Label>
                      <Input
                        id="customerName"
                        placeholder="Enter your full name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customerPhone" className="text-sm font-medium">
                        Phone Number *
                      </Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ""))}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={15}
                        className="w-full"
                        required
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Method Section */}
            <Card className="bg-white border-gray-200 shadow-sm w-full min-w-full checkout-form-card cart-card">
              <CardContent className="p-4 sm:p-6 w-full">
                <div className="flex flex-col space-y-1.5 p-0 pb-4">
                  <div className="font-semibold tracking-tight flex items-center text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Method
                  </div>
                </div>
                <div className="p-0">
                  <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="w-full">
                    <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pickup" id="pickup" />
                        <Label htmlFor="pickup" className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1 cursor-pointer text-sm sm:text-base">
                          Pickup
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="delivery"
                          id="delivery"
                          disabled={true}
                        />
                        <Label
                          htmlFor="delivery"
                          className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1 cursor-pointer text-sm sm:text-base text-gray-400"
                        >
                          Delivery (will be available soon)
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Pick up your order at our location
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pickup Time Section */}
            <Card className="bg-white border-gray-200 shadow-sm w-full min-w-full checkout-form-card cart-card">
              <CardContent className="p-4 sm:p-6 w-full">
                <div className="flex flex-col space-y-1.5 p-0 pb-4">
                  <div className="font-semibold tracking-tight flex items-center text-lg">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Pickup Time
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 flex items-center">
                    {restaurantStatus.isOpen ? (
                      <span>Restaurant is open now</span>
                    ) : (
                      <span>{nextOpeningTime.message}</span>
                    )}
                  </div>
                </div>
                <div className="p-0 space-y-3">
                  <RadioGroup value={pickupTime} onValueChange={setPickupTime} className="w-full">
                    <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="asap"
                          id="asap"
                          disabled={!asapAvailable}
                        />
                        <Label
                          htmlFor="asap"
                          className={`font-medium flex-1 cursor-pointer text-sm sm:text-base ${!asapAvailable ? 'text-gray-400 peer-disabled:cursor-not-allowed peer-disabled:opacity-70' : ''}`}
                        >
                          ASAP {asapAvailable ? <span className="text-xs text-gray-500">(we'll start your order right away)</span> : <span className="text-xs text-gray-500">(not available right now)</span>}
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="schedule" id="schedule" />
                        <Label htmlFor="schedule" className="font-medium flex-1 cursor-pointer text-sm sm:text-base">
                          Schedule for later
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>

                  {pickupTime === "schedule" && (
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1" onClick={handleCalendarClick}>
                        <Label
                          htmlFor="pickupDate"
                          className="text-sm font-medium flex items-center mt-[5px] cursor-pointer"
                          onClick={handleCalendarClick}
                        >
                          <Calendar className="w-4 h-4 mr-2 text-gray-600" /> Date
                        </Label>
                        <Input
                          id="pickupDate"
                          type="date"
                          value={formatDateForInput(selectedDate)}
                          onClick={handleCalendarClick}
                          onChange={handleDateChange}
                          min={formatDateForInput(minDateForPicker)}
                          className="w-full"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="pickupTimeSelect" className="text-sm font-medium">Time</Label>
                        <Select
                          value={selectedTime}
                          onValueChange={setSelectedTime}
                        >
                          <SelectTrigger id="pickupTimeSelect" className="w-full bg-white border-gray-300 text-gray-900 hover:bg-white focus:bg-white cursor-pointer">
                            <SelectValue placeholder={availableTimeSlots.length ? "Click to select a time" : "No times available"} />
                          </SelectTrigger>
                          <SelectContent
                            className="bg-white border border-gray-200 shadow-lg max-h-60 overflow-y-auto z-50"
                            side="bottom"
                            align="start"
                            sideOffset={4}
                            avoidCollisions={false}
                            sticky="always"
                          >
                            {availableTimeSlots.length > 0 ? (
                              availableTimeSlots.map((slot) => (
                                <SelectItem key={slot} value={slot} className="bg-white hover:bg-gray-50 text-gray-900 cursor-pointer">{slot}</SelectItem>
                              ))
                            ) : (
                              <div className="px-3 py-2 text-sm text-gray-500 bg-white">No available times</div>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {pickupTime === "schedule" && availableTimeSlots.length === 0 && (
                    <div className="text-xs sm:text-sm text-red-600 mt-2">
                      No available pickup times for the selected date. The restaurant may be closed on this day or all time slots have passed. Please choose another date.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="bg-white border-gray-200 shadow-sm cart-card">
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg text-gray-900">Order Summary</h3>
                  {mounted && (
                    <span className="text-sm text-gray-500">({cartItemCount} items)</span>
                  )}
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <div>
                      <span className="text-gray-600">Subtotal</span>
                      <div className="text-sm text-gray-700">Tax (10.25%)</div>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">${(subtotalAfterDiscount || 0).toFixed(2)}</span>
                      <div className="text-sm font-medium">${(tax || 0).toFixed(2)}</div>
                    </div>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>${(total || 0).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Coupon Code Section */}
            <Card className="bg-white border-gray-200 shadow-sm cart-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-3 text-gray-900">Coupon Code</h3>
                <div className="space-y-3">
                  {!appliedCoupon ? (
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 border-gray-300 focus:border-orange-400 focus:ring-orange-400"
                      />
                      <Button
                        onClick={handleApplyCoupon}
                        disabled={!couponCode.trim()}
                        size="sm"
                        className="bg-gray-500 hover:bg-gray-600 text-white text-xs px-3"
                      >
                        Apply
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-green-800">
                          Coupon: {appliedCoupon.code}
                        </p>
                        <p className="text-xs text-green-600">
                          {appliedCoupon.description}
                        </p>
                      </div>
                      <Button
                        onClick={handleRemoveCoupon}
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:text-green-800"
                      >
                        Remove
                      </Button>
                    </div>
                  )}
                  {couponError && (
                    <p className="text-sm text-red-600">{couponError}</p>
                  )}
                </div>

                {/* Proceed to Checkout Button */}
                {filteredItems.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                      {mounted && (
                        <span className="text-sm text-gray-600">Total ({cartItemCount} items)</span>
                      )}
                      <span className="font-semibold text-lg text-gray-900">${(total || 0).toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={handleProceedToCheckout}
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-base font-semibold py-4 rounded-lg shadow-lg transition-all duration-200 proceed-checkout-btn"
                      size="lg"
                      disabled={items.length === 0}
                    >
                      Proceed to Checkout
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        )}

      </div>
    </div>
  )
}
