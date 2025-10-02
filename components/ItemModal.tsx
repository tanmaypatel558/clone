'use client'

import Image from "next/image"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useEffect, useState } from "react"
import { 
  ItemCustomizationService, 
  ItemCustomizationState, 
  ItemCustomizationConfig,
  ToppingApplication,
  createItemCustomizationService,
  getItemTypeChecks,
  getMappedSizeKey,
  getMappedToppingPrice
} from "@/lib/item-customization"
import { 
  cheesePricing,
  toppingPricing,
  freshMozzarellaPricing,
  getDefaultPresetFillings
} from "@/lib/products-data"

interface ItemModalProps {
  selectedItem: any
  isEditMode?: boolean
  onSaveEdit?: (updatedItem: any) => void
  onAddToCart: (item: any, quantity: number) => void
  onClose: () => void
}

export default function ItemModal(props: ItemModalProps) {
  const {
    selectedItem,
    isEditMode = false,
    onSaveEdit,
    onAddToCart,
    onClose,
  } = props

  // Initialize customization service
  const [customizationService] = useState(() => createItemCustomizationService(selectedItem))
  const [state, setState] = useState<ItemCustomizationState>(customizationService.getState())
  const [config, setConfig] = useState<ItemCustomizationConfig>(customizationService.getCustomizationConfig())

  // Get item type checks
  const typeChecks = getItemTypeChecks(selectedItem)

  // Normalize arbitrary price shapes coming from admin data (number | { price | value })
  const toPriceNumber = (value: any): number => {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value) || 0
    if (value && typeof value === 'object') {
      const possible = (value as any).price ?? (value as any).value
      return typeof possible === 'number' ? possible : Number(possible) || 0
    }
    return 0
  }

  // Initialize state with selectedItem values when in edit mode
  useEffect(() => {
    if (isEditMode && selectedItem) {
      const initialState: Partial<ItemCustomizationState> = {
        selectedSize: selectedItem.size || "",
        selectedFlavor: selectedItem.flavor || "",
        selectedSauce: selectedItem.sauce || "House Mix Red Sauce",
        selectedCrust: selectedItem.crust || "Regular",
        selectedPreparation: selectedItem.preparation || "Regular Cook",
        selectedCookingStyle: selectedItem.cookingStyle || "Regular Cook",
        selectedCheese: selectedItem.cheese || "Shredded Mozzarella",
        selectedToppings: selectedItem.toppings || [],
        selectedExtras: selectedItem.extras || [],
        selectedDressing: selectedItem.dressing || "",
        selectedQuantity: selectedItem.quantity || 1,
        specialInstructions: selectedItem.specialInstructions || "",
        toppingApplication: selectedItem.toppingApplication || {}
      }
      customizationService.updateState(initialState)
      setState(customizationService.getState())
      setConfig(customizationService.getCustomizationConfig())
    }
  }, [isEditMode, selectedItem, customizationService])

  // Update config when state changes
  useEffect(() => {
    setConfig(customizationService.getCustomizationConfig())
  }, [state, customizationService])

  // Ensure a default selection so topping prices use correct tier
  useEffect(() => {
    // Default size for any item that exposes sizes
    if (config.showSize && !state.selectedSize) {
      const firstSize = (config.availableSizes || [])[0]?.name
      if (firstSize) {
        customizationService.updateState({ selectedSize: firstSize })
        setState(customizationService.getState())
      }
    }
    // Default flavor for slices
    if (typeChecks.isPizzaSlice() && !state.selectedFlavor) {
      const firstFlavor = (config.availableFlavors || [])[0]?.name
      if (firstFlavor) {
        customizationService.updateState({ selectedFlavor: firstFlavor })
        setState(customizationService.getState())
      }
    }
  }, [config, customizationService, props.selectedItem, state.selectedSize, state.selectedFlavor, typeChecks])

  // Handler functions using customization service
  const handleToppingToggle = (topping: string) => {
    customizationService.toggleTopping(topping)
    setState(customizationService.getState())
  }

  const handleToppingApplication = (topping: string, application: ToppingApplication) => {
    customizationService.updateToppingApplication(topping, application)
    setState(customizationService.getState())
  }

  const handleExtraToggle = (extra: string) => {
    customizationService.toggleExtra(extra)
    setState(customizationService.getState())
  }

  // Premium option handlers
  const handlePremiumCrustToggle = (premiumCrust: string) => {
    customizationService.togglePremiumCrust(premiumCrust)
    setState(customizationService.getState())
  }

  const handlePremiumCheeseToggle = (premiumCheese: string) => {
    customizationService.togglePremiumCheese(premiumCheese)
    setState(customizationService.getState())
  }

  const handlePremiumSauceToggle = (premiumSauce: string) => {
    customizationService.togglePremiumSauce(premiumSauce)
    setState(customizationService.getState())
  }

  const handlePremiumToppingToggle = (premiumTopping: string) => {
    customizationService.togglePremiumTopping(premiumTopping)
    setState(customizationService.getState())
  }

  const handlePremiumExtraToggle = (premiumExtra: string) => {
    customizationService.togglePremiumExtra(premiumExtra)
    setState(customizationService.getState())
  }

  const calculateTotalPrice = () => {
    return customizationService.calculateTotalPrice()
  }

  // For calzone, include base price plus extra toppings at $1.99 each
  const calculateCalzoneDisplayTotal = () => {
    if (!typeChecks.isCalzone()) return calculateTotalPrice()
    
    // Get base price
    const selectedSizeObj = Array.isArray(selectedItem?.sizes)
      ? (selectedItem.sizes as any[])?.find((s: any) => s?.name === state.selectedSize)
      : null
    const sizePrice = selectedSizeObj ? toPriceNumber(selectedSizeObj.price) : null
    const base = sizePrice != null ? sizePrice : toPriceNumber(selectedItem?.basePrice ?? 0)
    
    // Add extra toppings at $1.99 each
    let extraToppingsCost = 0
    if (state.selectedToppings.length > 0) {
      // Check which toppings are extra (have pricing in availableToppings)
      state.selectedToppings.forEach((topping) => {
        const isExtraTopping = selectedItem?.availableToppings?.some((t: any) => (t.name || t) === topping)
        if (isExtraTopping) {
          extraToppingsCost += 1.99
        }
      })
    }
    
    return Math.max(0, base + extraToppingsCost)
  }

  const createCustomizedItem = () => {
    try {
      return customizationService.createCustomizedItem()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Please complete all required selections")
      return null
    }
  }

  const handleAddToCart = () => {
    const customizedItem = createCustomizedItem()
    if (customizedItem) {
      onAddToCart(customizedItem, state.selectedQuantity)
      onClose()
    }
  }

  const handleSaveChanges = () => {
    const customizedItem = createCustomizedItem()
    if (customizedItem) {
      if (onSaveEdit) {
        onSaveEdit(customizedItem)
      }
      onClose()
      toast.success("Changes saved successfully!")
    }
  }

  if (!selectedItem) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full h-full sm:h-auto sm:max-w-[1120px] sm:max-h-[90vh] bg-white sm:rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] overflow-hidden sm:border sm:border-gray-200/50 flex flex-col z-[10000] pizza-modal-fullscreen" style={{ maxHeight: '100vh' }}>
        <div className="sticky top-0 bg-red-600 font-bold text-white z-10 p-3 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="flex-1 text-center">
              <h2 className="text-xl sm:text-3xl lg:text-4xl text-white block max-w-[100%] mx-auto break-words whitespace-normal">
                {selectedItem?.name}
              </h2>
            </div>
            <div className="flex-1 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-full p-2 sm:p-3 bg-black/40 hover:bg-black/60 transition-all duration-200 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-lg"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6 text-white drop-shadow-lg" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8 bg-transparent pizza-modal-scroll"> 
            {selectedItem && (
              <>
                {!typeChecks.isSides() && (
                  <div className="relative w-full h-40 sm:h-48 lg:h-56 rounded-3xl overflow-hidden shadow-2xl mb-4 sm:mb-6">
                    <Image
                      src={selectedItem.image || "/img/pizza pic.jpg"}
                      alt={selectedItem.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      priority={true}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    {(selectedItem.type === "vegetarian" || selectedItem.type === "customizable") && (
                      <Badge className={`absolute top-4 right-4 px-4 py-2 text-sm font-bold shadow-xl rounded-full ${selectedItem.type === "vegetarian" ? "bg-green-500 text-white" : "bg-blue-500 text-white"}`}>
                        {selectedItem.type === "vegetarian" ? "Veg" : "Custom"}
                      </Badge>
                    )}
                  </div>
                )}
                <div className="space-y-4 sm:space-y-8">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 sm:p-6 rounded-2xl border-l-4 border-red-500 shadow-lg">
                    <p className="text-gray-700 font-medium leading-relaxed text-base sm:text-lg">{selectedItem.description}</p>
                  </div>

                  {config.showSize && config.availableSizes && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Choose Your Size
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5 border-1-muted-foreground rounded-md p-1">
                        {config.availableSizes.map((size: any) => {
                          const isSelected = typeChecks.isWings() && selectedItem?.allowMultipleSizes 
                            ? state.selectedSizes.includes(size.name)
                            : state.selectedSize === size.name
                          
                          return (
                            <button
                              key={size.name}
                              onClick={() => {
                                if (typeChecks.isWings() && selectedItem?.allowMultipleSizes) {
                                  customizationService.toggleSize(size.name)
                                } else {
                                  customizationService.updateState({ selectedSize: size.name })
                                }
                                setState(customizationService.getState())
                              }}
                              className={`relative p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${isSelected
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                              style={{
                                backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                                borderColor: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                                color: isSelected ? 'white' : 'inherit'
                              }}
                            >
                              {isSelected && (
                                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-0.5">
                                <div className="font-semibold text-xs leading-tight">{size.name}</div>
                                <div className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-red-600'}`}>
                                  ${toPriceNumber(size.price).toFixed(2)}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showFlavor && config.availableFlavors && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Choose Flavor
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableFlavors.map((flavor: any) => {
                          const isSelected = state.selectedFlavors?.includes(flavor.name) || state.selectedFlavor === flavor.name
                          return (
                            <button
                              key={flavor.name}
                              onClick={() => {
                                if (typeChecks.isDrink()) {
                                  // For drinks, use single flavor selection
                                  customizationService.updateState({ 
                                    selectedFlavor: flavor.name,
                                    selectedFlavors: [flavor.name]
                                  })
                                } else {
                                  // For other items, use multiple flavor selection
                                  const currentFlavors = state.selectedFlavors || []
                                  const newFlavors = isSelected 
                                    ? currentFlavors.filter((f: string) => f !== flavor.name)
                                    : [...currentFlavors, flavor.name]
                                  customizationService.updateState({ selectedFlavors: newFlavors })
                                }
                                setState(customizationService.getState())
                              }}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${isSelected
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {isSelected && (
                                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-0.5">
                                <div className="font-semibold text-xs leading-tight">{flavor.name}</div>
                                <div className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-red-600'}`}>
                                  ${toPriceNumber(flavor.price).toFixed(2)}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showCheese && typeChecks.isPizzaSlice() && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Select Your Cheese Base
                        </span>
                      </label>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                          {config.availableCheeses?.map((cheese: string) => (
                            <button
                              key={cheese}
                              onClick={() => {
                                customizationService.updateState({ selectedCheese: cheese })
                                setState(customizationService.getState())
                              }}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedCheese === cheese
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {state.selectedCheese === cheese && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{cheese}</div>
                                {cheese === "Vegan Cheese" && (
                                  <div className="text-xs font-bold text-red-600">
                                    +${(() => {
                                      const sizeKey = state.selectedSize?.includes("Small") ? "small" :
                                        state.selectedSize?.includes("Medium") ? "medium" :
                                          state.selectedSize?.includes("Large") ? "large" : "xlarge"
                                      return cheesePricing[cheese as keyof typeof cheesePricing]?.[sizeKey as keyof typeof cheesePricing[keyof typeof cheesePricing]] || 0
                                    })()}
                                  </div>
                                )}
                                
                              </div>
                            </button>
                          ))}
                        </div>
                    </div>
                  )}


                  {config.showCrust && config.availableCrusts && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Choose Your Crust
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableCrusts.map((crust) => {
                          // Calculate thick crust price if this is the thick option
                          const isThickCrust = crust === 'Thick'
                          const thickCrustPrice = isThickCrust && state.selectedSize ? 
                            ((config as any).thickCrustPrice || 0) : 0
                          
                          return (
                            <button
                              key={crust}
                              onClick={() => {
                                customizationService.updateState({ selectedCrust: crust })
                                setState(customizationService.getState())
                              }}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedCrust === crust
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {state.selectedCrust === crust && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{crust}</div>
                                {isThickCrust && thickCrustPrice > 0 && (
                                  <div className="text-xs font-bold text-red-600">+${thickCrustPrice.toFixed(2)}</div>
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Premium Crust Options */}
                  {(() => {
                    // SIMPLE LOGIC: Show premium crust section if ANY premium crust option has price > 0 for selected size
                    const hasPremiumCrustOptions = selectedItem?.premiumCrustOptions && selectedItem.premiumCrustOptions.length > 0
                    
                    if (!hasPremiumCrustOptions || !state.selectedSize) {
                      return false
                    }
                    
                    // Check if any premium crust option has price > 0 for the selected size
                    const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                    const hasValidPrice = selectedItem.premiumCrustOptions.some((option: any) => {
                      const price = option.prices?.[sizeKey] || 0
                      return price > 0
                    })
                    
                    
                    
                    return hasValidPrice
                  })() && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                          Premium Crust Options
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {selectedItem.premiumCrustOptions.map((premiumCrust: any) => {
                          
                          // Check if this premium crust is available for the selected size
                          const isAvailableForSize = !state.selectedSize || !selectedItem.premiumCrustSizes || selectedItem.premiumCrustSizes.length === 0 || selectedItem.premiumCrustSizes.includes(state.selectedSize)
                          if (!isAvailableForSize) {
                            return null
                          }
                          
                          const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                          // Try multiple ways to get the price
                          let premiumPrice = premiumCrust.prices?.[sizeKey] || 0
                          
                          // If price is 0, try to get from other possible keys
                          if (premiumPrice === 0) {
                            premiumPrice = premiumCrust.prices?.medium || premiumCrust.prices?.small || premiumCrust.prices?.large || premiumCrust.prices?.extraLarge || 0
                          }
                          
                          // If still 0, try to get from the first available price
                          if (premiumPrice === 0 && premiumCrust.prices) {
                            const firstPriceKey = Object.keys(premiumCrust.prices)[0]
                            premiumPrice = premiumCrust.prices[firstPriceKey] || 0
                          }
                          
                          
                          // Hide options with price 0 or less
                          if (premiumPrice <= 0) {
                            return null
                          }
                          
                          return (
                            <button
                              key={premiumCrust.name}
                              onClick={() => handlePremiumCrustToggle(premiumCrust.name)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedPremiumCrust === premiumCrust.name
                                ? "bg-gradient-to-br from-yellow-500 via-orange-500 to-red-600 text-white border-orange-600 shadow-md"
                                : "bg-white text-gray-700 border-yellow-300 hover:border-orange-400 hover:shadow-sm hover:bg-yellow-50"
                                }`}
                            >
                              {state.selectedPremiumCrust === premiumCrust.name && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="absolute -top-1.5 -left-1.5 bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full shadow-md">
                                PREMIUM
                              </div>

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{premiumCrust.name}</div>
                                <div className="text-xs opacity-75">
                                  {premiumPrice > 0 ? `+$${premiumPrice.toFixed(2)}` : 'Price TBD'}
                                </div>
                                <div className="text-xs opacity-60">Premium</div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showCookingStyle && config.availableCookingStyles && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Cooking Style
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableCookingStyles.map((cookingStyle) => (
                          <button
                            key={cookingStyle}
                            onClick={() => {
                              customizationService.updateState({ selectedCookingStyle: cookingStyle })
                              setState(customizationService.getState())
                            }}
                            className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedCookingStyle === cookingStyle
                              ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                              }`}
                          >
                            {state.selectedCookingStyle === cookingStyle && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}

                            <div className="text-center space-y-1">
                              <div className="font-semibold text-xs leading-tight">{cookingStyle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {config.showSauce && config.availableSauces && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Pick Your Sauce
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableSauces.map((sauce) => (
                          <button
                            key={sauce}
                            onClick={() => {
                              customizationService.updateState({ selectedSauce: sauce })
                              setState(customizationService.getState())
                            }}
                            className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedSauce === sauce
                              ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                              }`}
                          >
                            {state.selectedSauce === sauce && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}
                            <div className="text-center space-y-1">
                              <div className="font-semibold text-xs leading-tight">{sauce}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {config.showDressing && config.availableDressings && (
                    <div className="space-y-1 sm:space-y-2 bg-red-50 p-3 sm:p-4 rounded-2xl border-2 border-red-100">
                      <label className="text-lg font-bold mb-1 sm:mb-2">
                        <span className="text-red-600">
                          Choose Your Dressing
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableDressings.map((dressing) => (
                          <button
                            key={dressing}
                            onClick={() => {
                              customizationService.updateState({ selectedDressing: dressing })
                              setState(customizationService.getState())
                            }}
                            className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedDressing === dressing
                              ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                              }`}
                          >
                            {state.selectedDressing === dressing && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}
                            <div className="text-center space-y-1">
                              <div className="font-semibold text-xs leading-tight">{dressing}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Premium Sauce Options */}
                  {(() => {
                    // SIMPLE LOGIC: Show premium sauce section if ANY premium sauce option has price > 0 for selected size
                    const hasPremiumSauceOptions = selectedItem?.premiumSauceOptions && selectedItem.premiumSauceOptions.length > 0
                    
                    if (!hasPremiumSauceOptions || !state.selectedSize) {
                      return false
                    }
                    
                    // Check if any premium sauce option has price > 0 for the selected size
                    const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                    const hasValidPrice = selectedItem.premiumSauceOptions.some((option: any) => {
                      const price = option.prices?.[sizeKey] || 0
                      return price > 0
                    })
                    
                    return hasValidPrice
                  })() && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                          Premium Sauce Options
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {selectedItem.premiumSauceOptions.map((premiumSauce: any) => {
                          // Check if this premium sauce is available for the selected size
                          const isAvailableForSize = !state.selectedSize || !selectedItem.premiumSauceSizes || selectedItem.premiumSauceSizes.length === 0 || selectedItem.premiumSauceSizes.includes(state.selectedSize)
                          if (!isAvailableForSize) return null
                          
                          const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                          const premiumPrice = premiumSauce.prices?.[sizeKey] || 0
                          
                          // Only show if price is greater than 0
                          if (premiumPrice <= 0) return null
                          
                          return (
                            <button
                              key={premiumSauce.name}
                              onClick={() => handlePremiumSauceToggle(premiumSauce.name)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedPremiumSauce === premiumSauce.name
                                ? "bg-gradient-to-br from-yellow-500 via-orange-500 to-red-600 text-white border-orange-600 shadow-md"
                                : "bg-white text-gray-700 border-yellow-300 hover:border-orange-400 hover:shadow-sm hover:bg-yellow-50"
                                }`}
                            >
                              {state.selectedPremiumSauce === premiumSauce.name && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="absolute -top-1.5 -left-1.5 bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full shadow-md">
                                PREMIUM
                              </div>

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{premiumSauce.name}</div>
                                <div className="text-xs opacity-75">+${premiumPrice.toFixed(2)}</div>
                                <div className="text-xs opacity-60">Premium</div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showCheese && typeChecks.isPizza() && !["White Truffle Pizza", "New York White Pizza", "New York Margherita Pizza"].includes(selectedItem?.name) && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Select Your Cheese Base
                        </span>
                      </label>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                          {config.availableCheeses?.map((cheese: string) => (
                            <button
                              key={cheese}
                              onClick={() => {
                                customizationService.updateState({ selectedCheese: cheese })
                                setState(customizationService.getState())
                              }}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedCheese === cheese
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {state.selectedCheese === cheese && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{cheese}</div>
                                {cheese === "Vegan Cheese" && (
                                  <div className="text-xs font-bold text-red-600">
                                    +${(() => {
                                      const sizeKey = state.selectedSize?.includes("Small") ? "small" :
                                        state.selectedSize?.includes("Medium") ? "medium" :
                                          state.selectedSize?.includes("Large") ? "large" : "xlarge"
                                      return cheesePricing[cheese as keyof typeof cheesePricing]?.[sizeKey as keyof typeof cheesePricing[keyof typeof cheesePricing]] || 0
                                    })()}
                                  </div>
                                )}
                                
                              </div>
                            </button>
                          ))}
                        </div>
                    </div>
                  )}

                  {/* Premium Cheese Options */}
                  {(() => {
                    // SIMPLE LOGIC: Show premium cheese section if ANY premium cheese option has price > 0 for selected size
                    const hasPremiumCheeseOptions = selectedItem?.premiumCheeseOptions && selectedItem.premiumCheeseOptions.length > 0
                    
                    if (!hasPremiumCheeseOptions || !state.selectedSize) {
                      return false
                    }
                    
                    // Check if any premium cheese option has price > 0 for the selected size
                    const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                    const hasValidPrice = selectedItem.premiumCheeseOptions.some((option: any) => {
                      const price = option.prices?.[sizeKey] || 0
                      return price > 0
                    })
                    
                    return hasValidPrice
                  })() && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                          Premium Cheese Options
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {selectedItem.premiumCheeseOptions.map((premiumCheese: any) => {
                          // Check if this premium cheese is available for the selected size
                          const isAvailableForSize = !state.selectedSize || !selectedItem.premiumCheeseSizes || selectedItem.premiumCheeseSizes.length === 0 || selectedItem.premiumCheeseSizes.includes(state.selectedSize)
                          if (!isAvailableForSize) return null
                          
                          const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                          const premiumPrice = premiumCheese.prices?.[sizeKey] || 0
                          
                          // Only show if price is greater than 0
                          if (premiumPrice <= 0) return null
                          
                          return (
                            <button
                              key={premiumCheese.name}
                              onClick={() => handlePremiumCheeseToggle(premiumCheese.name)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedPremiumCheese === premiumCheese.name
                                ? "bg-gradient-to-br from-yellow-500 via-orange-500 to-red-600 text-white border-orange-600 shadow-md"
                                : "bg-white text-gray-700 border-yellow-300 hover:border-orange-400 hover:shadow-sm hover:bg-yellow-50"
                                }`}
                            >
                              {state.selectedPremiumCheese === premiumCheese.name && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="absolute -top-1.5 -left-1.5 bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full shadow-md">
                                PREMIUM
                              </div>

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{premiumCheese.name}</div>
                                <div className="text-xs opacity-75">+${premiumPrice.toFixed(2)}</div>
                                <div className="text-xs opacity-60">Premium</div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Preset Fillings (No Extra Cost) */}
                  {typeChecks.isCalzone() && Array.isArray(selectedItem?.presetFillings) && selectedItem.presetFillings.length > 0 && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                          Select Your Fillings
                        </span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 sm:gap-2">
                        {(selectedItem.presetFillings as string[]).map((filling: string) => {
                          const isSelected = state.selectedToppings.includes(filling)
                          const isDisabled = false // Remove fillings limit
                          return (
                            <button
                              key={filling}
                              onClick={() => {
                                const current = state.selectedToppings
                                const next = isSelected
                                  ? current.filter((t) => t !== filling)
                                  : isDisabled
                                    ? current
                                    : [...current, filling]
                                customizationService.updateState({ selectedToppings: next })
                                setState(customizationService.getState())
                              }}
                              disabled={isDisabled}
                              className={`p-1.5 sm:p-2 text-sm border-2 rounded-xl transition-all duration-200 hover:scale-105 ${
                                isSelected
                                  ? "bg-green-600 text-white border-green-600 shadow-lg"
                                  : isDisabled
                                    ? "bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed"
                                    : "bg-green-50 text-green-800 border-green-200 hover:border-green-400 hover:shadow-md"
                              }`}
                            >
                              <div className="font-medium flex items-center justify-center">
                                {isSelected ? <span className="mr-1">✓</span> : null}
                                {filling}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                      <div className="bg-green-50 p-2 sm:p-3 rounded-xl border-l-4 border-green-500">
                        <p className="text-sm font-medium text-green-800">
                          Included Fillings (No Extra Cost). Please select up to {selectedItem?.maxFillings || 4} for your Calzone
                        </p>
                      </div>
                      {state.selectedToppings.length > 0 && (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-2 sm:p-3 rounded-xl border-l-4 border-blue-500">
                          <p className="text-sm font-medium text-blue-800">
                            Selected Fillings ({state.selectedToppings.length}/{selectedItem?.maxFillings || 4}):
                          </p>
                          <p className="text-sm text-blue-700 mt-0.5 sm:mt-1">
                            {state.selectedToppings.join(", ")}
                          </p>
                        </div>
                      )}
                    </div>
                  )}


                  {config.showCheese && !typeChecks.isPizza() && !typeChecks.isPizzaSlice() && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Select Your Cheese Base
                        </span>
                      </label>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableCheeses?.map((cheese: string) => (
                          <button
                            key={cheese}
                            onClick={() => {
                              customizationService.updateState({ selectedCheese: cheese })
                              setState(customizationService.getState())
                            }}
                            className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${state.selectedCheese === cheese
                              ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                              : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                              }`}
                          >
                            {state.selectedCheese === cheese && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}

                            <div className="text-center space-y-1">
                              <div className="font-semibold text-xs leading-tight">{cheese}</div>
                              {cheese === "Vegan Cheese" && (
                                <div className="text-xs font-bold text-red-600">
                                  +${(() => {
                                    const sizeKey = state.selectedSize?.includes("Small") ? "small" :
                                      state.selectedSize?.includes("Medium") ? "medium" :
                                        state.selectedSize?.includes("Large") ? "large" : "xlarge"
                                    return cheesePricing[cheese as keyof typeof cheesePricing]?.[sizeKey as keyof typeof cheesePricing[keyof typeof cheesePricing]] || 0
                                  })()}
                                </div>
                              )}
                              
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {config.showToppings && (
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Extra Toppings
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5 max-h-60 sm:max-h-72 overflow-y-auto pr-1 sm:pr-2">
                        {(config.availableToppings as any[])?.map((topping: any) => {
                          // Handle both string and object formats
                          const toppingName = typeof topping === 'string' ? topping : (topping as any).name || topping
                          const toppingObj: any = typeof topping === 'object' ? (topping as any) : null
                          
                          // Determine price for current size (if provided)
                          const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                          const toppingPrice = toppingObj?.prices ? (toppingObj.prices[sizeKey] || 0) : 0
                          
                          // Hide items that are explicitly free (price <= 0) when pricing is provided
                          if (toppingObj && toppingObj.prices && toppingPrice <= 0) {
                            return null
                          }
                          
                          const isSelected = state.selectedToppings.includes(toppingName)
                          const currentApplication = state.toppingApplication[toppingName] || 'whole'
                          
                          return (
                            <div key={toppingName} className="space-y-2">
                              <button
                                onClick={() => {
                                  const next = isSelected
                                    ? state.selectedToppings.filter((t) => t !== toppingName)
                                    : [...state.selectedToppings, toppingName]
                                  customizationService.updateState({ selectedToppings: next })
                                  setState(customizationService.getState())
                                }}
                                className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group w-full ${isSelected
                                  ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                  : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                  }`}
                              >
                                <div className="text-center space-y-1">
                                  <div className="font-semibold text-xs leading-tight">{toppingName}</div>
                                  {toppingPrice > 0 && (
                                    <div className="text-xs font-bold text-red-600">+${toppingPrice.toFixed(2)}</div>
                                  )}
                                </div>
                              </button>
                              
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showExtras && typeChecks.isPizzaSlice() && (
                    <div className="space-y-2 sm:space-y-3">
                      <label className="text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Extras
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableExtras?.map((extra: any, idx: number) => {
                          const extraName = typeof extra === 'string' ? extra : (extra?.name || String(extra))
                          const extraPrice = typeof extra === 'object' && extra?.price != null ? extra.price : 0
                          const isSelected = state.selectedExtras.includes(extraName)
                          
                          // Hide extras with price 0 or less
                          if (extraPrice <= 0) {
                            return null
                          }
                          
                          return (
                            <button
                              key={`${extraName}-${idx}`}
                              onClick={() => handleExtraToggle(extraName)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${isSelected
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {isSelected && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-0.5">
                                <div className="font-semibold text-xs leading-tight">{extraName}</div>
                                <div className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-red-600'}`}>
                                  +${extraPrice.toFixed(2)}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {config.showExtras && (
                    <div className="space-y-2 sm:space-y-3">
                      <label className="text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Add Extras
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {config.availableExtras?.map((extra: any, idx: number) => {
                          const extraName = typeof extra === 'string' ? extra : (extra?.name || String(extra))
                          const extraObj = typeof extra === 'object' ? extra : null
                          const isSelected = state.selectedExtras.includes(extraName)
                          
                          // Calculate size-based price
                          let extraPrice = 0
                          if (extraObj) {
                            // Check if this is a pan size for special pricing
                            if (state.selectedSize && (state.selectedSize.includes('Pan') || state.selectedSize.includes('pan'))) {
                              extraPrice = extraObj.panPrice || 0
                            } else if (extraObj.prices) {
                              const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                              extraPrice = extraObj.prices[sizeKey] || extraObj.prices.medium || 1.50
                            } else {
                              extraPrice = extraObj.price || 0
                            }
                          } else {
                            extraPrice = typeof extra === 'object' && extra?.price != null ? extra.price : 0
                          }
                          
                          // Hide extras with price 0 or less
                          if (extraPrice <= 0) {
                            return null
                          }
                          return (
                            <button
                              key={`${extraName}-${idx}`}
                              onClick={() => handleExtraToggle(extraName)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${isSelected
                                ? "bg-gradient-to-br from-red-500 via-red-600 to-orange-600 text-white border-red-600 shadow-md"
                                : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:shadow-sm hover:bg-gray-50"
                                }`}
                            >
                              {isSelected && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="text-center space-y-0.5">
                                <div className="font-semibold text-xs leading-tight">{extraName}</div>
                                <div className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-red-600'}`}>
                                  +${extraPrice.toFixed(2)}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Premium Extras Options */}
                  {(() => {
                    // SIMPLE LOGIC: Show premium extras section if ANY premium extra option has price > 0 for selected size
                    const hasPremiumExtrasOptions = selectedItem?.premiumExtrasOptions && selectedItem.premiumExtrasOptions.length > 0
                    
                    if (!hasPremiumExtrasOptions || !state.selectedSize) {
                      return false
                    }
                    
                    // Check if any premium extra option has price > 0 for the selected size
                    const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                    const hasValidPrice = selectedItem.premiumExtrasOptions.some((option: any) => {
                      const price = option.prices?.[sizeKey] || 0
                      return price > 0
                    })
                    
                    return hasValidPrice
                  })() && (
                    <div className="space-y-2 sm:space-y-3">
                      <label className="text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                        <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                          Premium Extras
                        </span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5">
                        {selectedItem.premiumExtrasOptions.map((premiumExtra: any, idx: number) => {
                          // Since we already check size availability at section level, we can proceed
                          
                          const extraName = premiumExtra.name
                          const isSelected = state.selectedPremiumExtras.includes(extraName)
                          
                          // Calculate size-based price
                          const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                          const extraPrice = premiumExtra.prices?.[sizeKey] || premiumExtra.prices.medium || 1.50
                          
                          // Only show if price is greater than 0
                          if (extraPrice <= 0) return null
                          
                          return (
                            <button
                              key={`premium-${extraName}-${idx}`}
                              onClick={() => handlePremiumExtraToggle(extraName)}
                              className={`relative p-1.5 sm:p-2.5 border rounded-md transition-all duration-200 hover:scale-102 group ${isSelected
                                ? "bg-gradient-to-br from-yellow-500 via-orange-500 to-red-600 text-white border-orange-600 shadow-md"
                                : "bg-white text-gray-700 border-yellow-300 hover:border-orange-400 hover:shadow-sm hover:bg-yellow-50"
                                }`}
                            >
                              {isSelected && (
                                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              )}

                              <div className="absolute -top-1.5 -left-1.5 bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full shadow-md">
                                PREMIUM
                              </div>

                              <div className="text-center space-y-1">
                                <div className="font-semibold text-xs leading-tight">{extraName}</div>
                                <div className="text-xs font-bold text-red-600">
                                  +${extraPrice.toFixed(2)}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Topping Portion Selection - Only show if toppings are selected */}
                  {state.selectedToppings.length > 0 && typeChecks.isPizza() && (
                    <div className="space-y-2 sm:space-y-3">
                      <label className="text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          Select portion for toppings:
                        </span>
                      </label>
                      <div className="space-y-3">
                        {state.selectedToppings.map((topping) => (
                          <div key={topping} className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">{topping}</span>
                              <span className="text-sm font-semibold text-red-600">
                                +${getMappedToppingPrice(topping, state.selectedSize, typeChecks.isPizza(), props.selectedItem).toFixed(2)}
                              </span>
                            </div>

                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleToppingApplication(topping, 'left')}
                                className={`flex-1 flex items-center justify-center space-x-1 p-2 rounded-md text-xs font-medium transition-all ${state.toppingApplication[topping] === 'left'
                                  ? 'bg-gray-800 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                              >
                                <div className="w-3 h-3 rounded-full border border-current">
                                  <div className="w-1.5 h-3 bg-current rounded-l-full"></div>
                                </div>
                                <span>Left Half</span>
                              </button>

                              <button
                                onClick={() => handleToppingApplication(topping, 'right')}
                                className={`flex-1 flex items-center justify-center space-x-1 p-2 rounded-md text-xs font-medium transition-all ${state.toppingApplication[topping] === 'right'
                                  ? 'bg-gray-800 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                              >
                                <div className="w-3 h-3 rounded-full border border-current">
                                  <div className="w-1.5 h-3 bg-current rounded-r-full ml-1.5"></div>
                                </div>
                                <span>Right Half</span>
                              </button>

                              <button
                                onClick={() => handleToppingApplication(topping, 'whole')}
                                className={`flex-1 flex items-center justify-center space-x-1 p-2 rounded-md text-xs font-medium transition-all ${state.toppingApplication[topping] === 'whole'
                                  ? 'bg-gray-800 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                              >
                                <div className="w-3 h-3 rounded-full border border-current bg-current"></div>
                                <span>Whole</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!typeChecks.isCalzone() && typeChecks.isPizza() && (
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 p-3 sm:p-4 rounded-2xl border-2 border-red-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          {/* Always show size information */}
                          <div className="text-sm text-gray-700 font-semibold">
                            Size: {state.selectedSize || 'Select a size'} 
                            {state.selectedSize && (
                              <span> - ${toPriceNumber(selectedItem.sizes?.find((s: any) => s.name === state.selectedSize)?.price ?? selectedItem.basePrice).toFixed(2)}</span>
                            )}
                          </div>
                          {/* Toppings summary hidden for calzone; show only if any selected */}
                          {!typeChecks.isCalzone() && state.selectedToppings.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extra toppings: {state.selectedToppings.length} items
                              {state.selectedToppings.map((topping) => {
                                const portion = state.toppingApplication[topping] || 'whole'
                                let basePrice = getMappedToppingPrice(topping, state.selectedSize, typeChecks.isPizza(), props.selectedItem)
                                const portionMultiplier = (portion === 'left' || portion === 'right') ? 0.5 : 1
                                const actualPrice = basePrice * portionMultiplier
                                let portionAbbr = 'W'
                                if (portion === 'left') portionAbbr = 'L'
                                else if (portion === 'right') portionAbbr = 'R'
                                return (
                                  <div key={topping} className="text-xs text-gray-500 ml-2">
                                    • {topping} ({portionAbbr}) - ${actualPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.selectedCheese === "Vegan Cheese" && (
                            <div className="text-sm text-gray-600 font-medium">
                              Premium cheese: +${(() => {
                                const sizeKey = state.selectedSize?.includes("Small") ? "small" :
                                  state.selectedSize?.includes("Medium") ? "medium" :
                                    state.selectedSize?.includes("Large") ? "large" : "xlarge"
                                return cheesePricing[state.selectedCheese as keyof typeof cheesePricing]?.[sizeKey as keyof typeof cheesePricing[keyof typeof cheesePricing]] || 0
                              })()}
                            </div>
                          )}
                          
                          {/* Extras information - show only if any selected */}
                          {state.selectedExtras.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extras: {state.selectedExtras.length} items
                              {state.selectedExtras.map((extra) => {
                                // Check if this is an admin-created extra with size-based pricing
                                const adminExtra = props.selectedItem?.availableExtras?.find((e: any) => (e.name || e) === extra)
                                let extraPrice = 0
                                if (adminExtra && adminExtra.prices) {
                                  const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                                  extraPrice = adminExtra.prices[sizeKey] || adminExtra.prices.medium || 1.50
                                } else {
                                  const extraOption = config.availableExtras?.find(opt => opt.name === extra)
                                  extraPrice = extraOption?.price || 0
                                }
                                return (
                                  <div key={extra} className="text-xs text-gray-500 ml-2">
                                    • {extra} - ${extraPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {/* Premium options information - show only if any selected */}
                          {(state.selectedPremiumCrust || state.selectedPremiumCheese || state.selectedPremiumSauce || state.selectedPremiumToppings.length > 0 || state.selectedPremiumExtras.length > 0) && (
                            <div className="text-sm text-gray-600 font-medium">
                              Premium options:
                              {state.selectedPremiumCrust && (
                                <div className="text-xs text-gray-500 ml-2">• Premium Crust: {state.selectedPremiumCrust}</div>
                              )}
                              {state.selectedPremiumCheese && (
                                <div className="text-xs text-gray-500 ml-2">• Premium Cheese: {state.selectedPremiumCheese}</div>
                              )}
                              {state.selectedPremiumSauce && (
                                <div className="text-xs text-gray-500 ml-2">• Premium Sauce: {state.selectedPremiumSauce}</div>
                              )}
                              {state.selectedPremiumToppings.length > 0 && (
                                <div className="text-xs text-gray-500 ml-2">• Premium Toppings: {state.selectedPremiumToppings.join(', ')}</div>
                              )}
                              {state.selectedPremiumExtras.length > 0 && (
                                <div className="text-xs text-gray-500 ml-2">• Premium Extras: {state.selectedPremiumExtras.join(', ')}</div>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Total Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isPizzaSlice() && (
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 p-3 sm:p-4 rounded-2xl border-2 border-red-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          {state.selectedFlavor && (
                            <div className="text-sm text-gray-700 font-semibold">
                              Flavor: {state.selectedFlavor} - ${toPriceNumber(selectedItem.flavors?.find((f: any) => f.name === state.selectedFlavor)?.price ?? selectedItem.basePrice).toFixed(2)}
                            </div>
                          )}
                          {state.selectedFlavors && state.selectedFlavors.length > 0 && (
                            <div className="text-sm text-gray-700 font-semibold">
                              Flavors: {state.selectedFlavors.join(', ')} - ${calculateTotalPrice().toFixed(2)}
                            </div>
                          )}
                          {state.selectedToppings.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extra toppings: {state.selectedToppings.length} items
                              {state.selectedToppings.map((topping) => {
                                const portion = state.toppingApplication[topping] || 'whole'
                                let basePrice = getMappedToppingPrice(topping, state.selectedSize, typeChecks.isPizza(), props.selectedItem)
                                const portionMultiplier = (portion === 'left' || portion === 'right') ? 0.5 : 1
                                const actualPrice = basePrice * portionMultiplier
                                let portionAbbr = 'W'
                                if (portion === 'left') portionAbbr = 'L'
                                else if (portion === 'right') portionAbbr = 'R'
                                return (
                                  <div key={topping} className="text-xs text-gray-500 ml-2">
                                    • {topping} ({portionAbbr}) - ${actualPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.selectedExtras.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extras: {state.selectedExtras.length} items
                              {state.selectedExtras.map((extra) => {
                                // Check if this is an admin-created extra with size-based pricing
                                const adminExtra = props.selectedItem?.availableExtras?.find((e: any) => (e.name || e) === extra)
                                let extraPrice = 0
                                if (adminExtra && adminExtra.prices) {
                                  const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                                  extraPrice = adminExtra.prices[sizeKey] || adminExtra.prices.medium || 1.50
                                } else {
                                  const extraOption = config.availableExtras?.find(opt => opt.name === extra)
                                  extraPrice = extraOption?.price || 0
                                }
                                return (
                                  <div key={extra} className="text-xs text-gray-500 ml-2">
                                    • {extra} - ${extraPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Total Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  {typeChecks.isGyro() && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 sm:p-4 rounded-2xl border-2 border-green-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.specialInstructions && (
                            <div className="text-sm text-gray-600 font-medium">
                              Special instructions added
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isPasta() && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-2xl border-2 border-blue-100">
                      {/* Pasta special description */}
                      <div className="mb-3 p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl border-2 border-yellow-300 shadow-sm">
                        <p className="text-sm font-bold text-orange-800 text-center">
                          🍝 Pasta Dishes are served with Bread Sticks
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.selectedSize && (
                            <div className="text-sm text-gray-600 font-medium">
                              Size: {state.selectedSize} - ${(() => {
                                const selectedSizeObj = selectedItem?.sizes?.find((s: any) => s?.name === state.selectedSize)
                                return selectedSizeObj ? toPriceNumber(selectedSizeObj.price).toFixed(2) : '0.00'
                              })()}
                            </div>
                          )}
                          {state.selectedExtras.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extras: {state.selectedExtras.length} items
                              {state.selectedExtras.map((extra) => {
                                const adminExtra = selectedItem?.availableExtras?.find((e: any) => (e.name || e) === extra)
                                let extraPrice = 0
                                if (adminExtra) {
                                  // Check if this is a pan size for special pricing
                                  if (state.selectedSize && (state.selectedSize.includes('Pan') || state.selectedSize.includes('pan'))) {
                                    extraPrice = adminExtra.panPrice || 0
                                  } else {
                                    extraPrice = adminExtra.price || 0
                                  }
                                }
                                return (
                                  <div key={extra} className="text-xs text-gray-500 ml-2">
                                    • {extra} - ${extraPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.specialInstructions && (
                            <div className="text-sm text-gray-600 font-medium">
                              Special instructions added
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Total Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isSub() && (
                    <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-3 sm:p-4 rounded-2xl border-2 border-purple-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.specialInstructions && (
                            <div className="text-sm text-gray-600 font-medium">
                              Special instructions added
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isCalzone() && (
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-3 sm:p-4 rounded-2xl border-2 border-amber-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.selectedToppings.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Fillings: {state.selectedToppings.length} items
                              {state.selectedToppings.map((filling) => {
                                // Check if this is an extra topping (has pricing)
                                const isExtraTopping = props.selectedItem?.availableToppings?.some((t: any) => (t.name || t) === filling)
                                const extraPrice = isExtraTopping ? 1.99 : 0
                                
                                return (
                                  <div key={filling} className="text-xs text-gray-500 ml-2">
                                    • {filling} {isExtraTopping ? `- $${extraPrice.toFixed(2)}` : '(included)'}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.specialInstructions && (
                            <div className="text-sm text-gray-600 font-medium">
                              Special instructions added
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Total Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateCalzoneDisplayTotal().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isSalad() && (
                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-3 sm:p-4 rounded-2xl border-2 border-teal-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.selectedDressing && (
                            <div className="text-sm text-gray-600 font-medium">
                              Dressing: {state.selectedDressing}
                            </div>
                          )}
                          {state.selectedToppings.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extra toppings: {state.selectedToppings.length} items
                              {state.selectedToppings.map((topping) => {
                                // For salads, use salad topping pricing
                                let basePrice = 0
                                const adminTopping = props.selectedItem?.availableToppings?.find((t: any) => (t.name || t) === topping)
                                if (adminTopping && adminTopping.prices) {
                                  const sizeKey = getMappedSizeKey(state.selectedSize, false) // false for non-pizza
                                  basePrice = adminTopping.prices[sizeKey] || adminTopping.prices.medium || 0.99
                                } else {
                                  basePrice = 0.99 // Default salad topping price
                                }
                                
                                return (
                                  <div key={topping} className="text-xs text-gray-500 ml-2">
                                    • {topping} - ${basePrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.selectedExtras.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Extras: {state.selectedExtras.length} items
                              {state.selectedExtras.map((extra) => {
                                // Check if this is an admin-created extra with size-based pricing
                                const adminExtra = props.selectedItem?.availableExtras?.find((e: any) => (e.name || e) === extra)
                                let extraPrice = 0
                                if (adminExtra && adminExtra.prices) {
                                  const sizeKey = getMappedSizeKey(state.selectedSize, typeChecks.isPizza())
                                  extraPrice = adminExtra.prices[sizeKey] || adminExtra.prices.medium || 1.50
                                } else {
                                  const extraOption = config.availableExtras?.find(opt => opt.name === extra)
                                  extraPrice = extraOption?.price || 0
                                }
                                return (
                                  <div key={extra} className="text-xs text-gray-500 ml-2">
                                    • {extra} - ${extraPrice.toFixed(2)}
                                  </div>
                                )
                              })}
                            </div>
                          )}
                          {state.specialInstructions && (
                            <div className="text-sm text-gray-600 font-medium">
                              Special instructions added
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Total Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isDrink() && (
                    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-3 sm:p-4 rounded-2xl border-2 border-cyan-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                          {state.selectedFlavor && (
                            <div className="text-sm text-gray-600 font-medium">
                              Flavor: {state.selectedFlavor}
                            </div>
                          )}
                          {state.selectedFlavors && state.selectedFlavors.length > 0 && (
                            <div className="text-sm text-gray-600 font-medium">
                              Flavors: {state.selectedFlavors.join(', ')}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {typeChecks.isSides() && (
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 sm:p-4 rounded-2xl border-2 border-orange-100">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 sm:space-y-2">
                          <div className="text-sm text-gray-700 font-semibold">
                            {selectedItem?.name}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 font-medium">Price</div>
                          <span className="text-3xl font-bold text-black">
                            ${calculateTotalPrice().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {config.showSpecialInstructions && (
                    <div className="mt-3 sm:mt-4">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-2">Special Instructions</h3>
                      <textarea
                        value={state.specialInstructions || ""}
                        onChange={(e) => {
                          customizationService.updateState({ specialInstructions: e.target.value })
                          setState(customizationService.getState())
                        }}
                        placeholder={selectedItem?.specialInstructionsPlaceholder || "Any special requests or instructions (optional)..."}
                        className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        rows={3}
                      />
                    </div>
                  )}

                </div>
              </>
            )}
          </div>

          <div className="p-3 sm:p-6 bg-transparent mt-auto border-t border-gray-100 relative z-10">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => {
                    customizationService.updateState({ selectedQuantity: Math.max(1, state.selectedQuantity - 1) })
                    setState(customizationService.getState())
                  }}
                  disabled={state.selectedQuantity <= 1}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="text-lg font-bold w-6 text-center transition-all duration-300 transform hover:scale-110 hover:text-red-600">{state.selectedQuantity}</span>
                <button
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300 hover:scale-110"
                  onClick={() => {
                    customizationService.updateState({ selectedQuantity: state.selectedQuantity + 1 })
                    setState(customizationService.getState())
                  }}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <Button
                onClick={() => {
                  if (isEditMode) {
                    // In edit mode, save the changes
                    handleSaveChanges()
                  } else {
                    // In add mode, add to cart
                    handleAddToCart()
                  }
                }}
                className="flex-1 max-w-xs h-16 px-4 text-sm font-semibold rounded-2xl bg-red-600 hover:bg-gray-800 text-white flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-1 transform"
                size="lg"
              >
                <span className="text-lg text-white">{isEditMode ? "✓" : "+"}</span>
                <span className="font-extrabold text-white">{isEditMode ? "Save Changes" : "Add to Cart"}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


