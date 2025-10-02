// Item customization logic and utilities
// This file handles all the business logic for item customization

import { CartItem } from './types'
import {
  buildYourOwnSauceOptions,
  crustOptions,
  cheeseOptions,
  pizzaSliceCheeseOptions,
  preparationOptions,
  cheesePricing,
  toppingOptions,
  pizzaToppingOptions,
  toppingPricing,
  extraOptions,
  saladDressingOptions,
  saladToppingOptions,
  calzoneFillingOptions,
  calzoneToppingOptions,
  computeItemPrice,
  getPizzaSizeUIConfig,
  getCheeseOptionsForItem,
  isPizzaCategory,
  isPizzaSliceCategory,
  isCalzoneCategory,
  isSaladCategory,
  isAppetizerCategory,
  isGyroCategory,
  isPastaCategory,
  isSubCategory,
  isSidesCategory,
  isDrinkCategory
} from './products-data'
import { getSizeKey, getToppingPriceSizeKey } from './products-data'

export type ToppingApplication = 'left' | 'right' | 'whole'

export interface ItemCustomizationState {
  selectedSize: string
  selectedSizes: string[] // For wings with multiple sizes
  selectedFlavor: string
  selectedFlavors: string[]
  selectedSauce: string
  selectedCrust: string
  selectedPreparation: string
  selectedCookingStyle: string
  selectedCheese: string
  selectedToppings: string[]
  selectedExtras: string[]
  selectedDressing: string
  selectedQuantity: number
  specialInstructions: string
  toppingApplication: { [key: string]: ToppingApplication }
  // Premium options
  selectedPremiumCrust: string
  selectedPremiumCheese: string
  selectedPremiumSauce: string
  selectedPremiumToppings: string[]
  selectedPremiumExtras: string[]
}

export interface ItemCustomizationConfig {
  showSize: boolean
  showFlavor: boolean
  showSauce: boolean
  showCrust: boolean
  showCheese: boolean
  showToppings: boolean
  showExtras: boolean
  showDressing: boolean
  showPreparation: boolean
  showCookingStyle: boolean
  showSpecialInstructions: boolean
  maxToppings?: number
  availableSizes?: any[]
  availableFlavors?: any[]
  availableSauces?: string[]
  availableCrusts?: string[]
  availableCheeses?: string[]
  availableToppings?: any[]
  availableExtras?: any[]
  availableDressings?: string[]
  availablePreparations?: string[]
  availableCookingStyles?: string[]
  thickCrustPrice?: number
}

export class ItemCustomizationService {
  private item: any
  private state: ItemCustomizationState

  constructor(item: any, initialState?: Partial<ItemCustomizationState>) {
    this.item = ItemCustomizationService.normalizeItem(item)
    this.state = {
      selectedSize: "",
      selectedSizes: [],
      selectedFlavor: "",
      selectedFlavors: [],
      selectedSauce: "House Mix Red Sauce",
      selectedCrust: "Regular",
      selectedPreparation: "Regular Cook",
      selectedCookingStyle: "Regular Cook",
      selectedCheese: "Shredded Mozzarella",
      selectedToppings: [],
      selectedExtras: [],
      selectedDressing: "",
      selectedQuantity: 1,
      specialInstructions: "",
      toppingApplication: {},
      // Premium options
      selectedPremiumCrust: "",
      selectedPremiumCheese: "",
      selectedPremiumSauce: "",
      selectedPremiumToppings: [],
      selectedPremiumExtras: [],
      ...initialState
    }
  }

  // Ensure incoming item has primitive-friendly fields for UI usage
  private static toPriceNumber(value: any): number {
    if (typeof value === 'number') return value
    if (typeof value === 'string') return Number(value) || 0
    if (value && typeof value === 'object') {
      const possible = (value as any).price ?? (value as any).value
      return typeof possible === 'number' ? possible : Number(possible) || 0
    }
    return 0
  }

  private static normalizeItem(raw: any): any {
    if (!raw || typeof raw !== 'object') return raw
    const name = typeof raw.name === 'object' ? String(raw.name?.name ?? '') : String(raw.name ?? '')
    const description = typeof raw.description === 'object' ? String(raw.description?.text ?? '') : String(raw.description ?? '')
    const basePrice = ItemCustomizationService.toPriceNumber(raw.basePrice)
    const image = typeof raw.image === 'object' ? String(raw.image?.src ?? raw.image?.url ?? '') : String(raw.image ?? '')
    const category = typeof raw.category === 'object' ? String(raw.category?.value ?? '') : String(raw.category ?? '')
    const type = typeof raw.type === 'object' ? String(raw.type?.value ?? '') : String(raw.type ?? '')
    const sizes = Array.isArray(raw.sizes) ? raw.sizes.map((s: any) => ({
      ...s,
      name: typeof s?.name === 'object' ? String(s?.name?.name ?? '') : String(s?.name ?? ''),
      price: ItemCustomizationService.toPriceNumber(s?.price)
    })) : raw.sizes
    const flavors = Array.isArray(raw.flavors) ? raw.flavors.map((f: any) => ({
      ...f,
      name: typeof f?.name === 'object' ? String(f?.name?.name ?? '') : String(f?.name ?? ''),
      price: ItemCustomizationService.toPriceNumber(f?.price)
    })) : raw.flavors
    const availableToppings = Array.isArray(raw.availableToppings) ? raw.availableToppings.map((t: any) => {
      if (typeof t === 'string') return t
      if (t && typeof t === 'object') {
        const prices = t.prices && typeof t.prices === 'object'
          ? Object.fromEntries(Object.entries(t.prices).map(([k, v]) => [k, ItemCustomizationService.toPriceNumber(v)]))
          : undefined
        return { ...t, name: typeof t.name === 'object' ? String(t.name?.name ?? '') : String(t.name ?? ''), prices }
      }
      return String(t)
    }) : raw.availableToppings
    const availableExtras = Array.isArray(raw.availableExtras) ? raw.availableExtras.map((e: any) => {
      if (typeof e === 'string') return e
      if (e && typeof e === 'object') {
        if (e.prices && typeof e.prices === 'object') {
          const prices = Object.fromEntries(Object.entries(e.prices).map(([k, v]) => [k, ItemCustomizationService.toPriceNumber(v)]))
          return { ...e, name: typeof e.name === 'object' ? String(e.name?.name ?? '') : String(e.name ?? ''), prices }
        }
        return { ...e, name: typeof e.name === 'object' ? String(e.name?.name ?? '') : String(e.name ?? ''), price: ItemCustomizationService.toPriceNumber(e.price) }
      }
      return e
    }) : raw.availableExtras
    return {
      ...raw,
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
    }
  }

  // Item type checks
  isPizza(): boolean {
    return isPizzaCategory(this.item)
  }

  isPizzaSlice(): boolean {
    return isPizzaSliceCategory(this.item)
  }

  isBuildYourOwnOrSpecialty(): boolean {
    return isPizzaCategory(this.item)
  }

  isSpecialtyPizza(): boolean {
    return false // Specialty pizza detection removed
  }

  isCalzone(): boolean {
    return isCalzoneCategory(this.item)
  }

  isSalad(): boolean {
    return isSaladCategory(this.item)
  }

  isAppetizer(): boolean {
    return isAppetizerCategory(this.item)
  }

  isWings(): boolean {
    return this.item?.category === 'wings'
  }

  isGyro(): boolean {
    return isGyroCategory(this.item)
  }

  isPasta(): boolean {
    return isPastaCategory(this.item)
  }

  isSub(): boolean {
    return isSubCategory(this.item)
  }

  isSides(): boolean {
    return isSidesCategory(this.item)
  }

  isDrink(): boolean {
    return isDrinkCategory(this.item)
  }

  // Get configuration for what options to show
  getCustomizationConfig(): ItemCustomizationConfig {
    const sizeUI = getPizzaSizeUIConfig(this.isPizza() ? this.state.selectedSize : undefined)
    const displayCheeseOptions = getCheeseOptionsForItem(this.item)

    // Check if item has custom sizes/flavors from admin
    const hasCustomSizes = this.item.sizes && Array.isArray(this.item.sizes) && this.item.sizes.length > 0
    const hasCustomFlavors = this.item.flavors && Array.isArray(this.item.flavors) && this.item.flavors.length > 0

    // Check if item has admin-created toppings and extras
    const hasAdminToppings = this.item.availableToppings && Array.isArray(this.item.availableToppings) && this.item.availableToppings.length > 0
    const hasAdminExtras = this.item.availableExtras && Array.isArray(this.item.availableExtras) && this.item.availableExtras.length > 0
    const hasAdminSauces = this.item.availableSauces && Array.isArray(this.item.availableSauces) && this.item.availableSauces.length > 0
    const hasAdminCrusts = this.item.availableCrusts && Array.isArray(this.item.availableCrusts) && this.item.availableCrusts.length > 0
    const hasAdminCheeses = this.item.availableCheeses && Array.isArray(this.item.availableCheeses) && this.item.availableCheeses.length > 0
    const hasAdminDressings = this.item.availableDressings && Array.isArray(this.item.availableDressings) && this.item.availableDressings.length > 0
    const hasAdminPreparations = this.item.availablePreparations && Array.isArray(this.item.availablePreparations) && this.item.availablePreparations.length > 0
    

    // Get toppings - use admin-created if available, otherwise use defaults
    let availableToppings: any[] = []
    if (hasAdminToppings) {
      // Keep admin toppings objects (with pricing) as-is so pricing updates when size changes
      availableToppings = this.item.availableToppings
      
    } else {
      // Use default toppings based on item type
      availableToppings = this.isCalzone() ? calzoneToppingOptions :
        this.isPizzaSlice() ? toppingOptions : 
        this.isSalad() ? saladToppingOptions : pizzaToppingOptions
      
    }

    // Get extras - use admin-created if available, otherwise use defaults
    let availableExtras: any[] = []
    if (hasAdminExtras) {
      // Convert admin extras (objects with pricing) to the format expected by the service
      availableExtras = this.item.availableExtras.map((extra: any) => ({
        name: extra.name || extra,
        price: extra.prices ? extra.prices[getSizeKey(this.state.selectedSize)] || 1.50 : (extra.price || 1.50),
        panPrice: extra.panPrice || 0
      }))
    } else {
      availableExtras = extraOptions
    }

    // For pizza items, filter out "Extra Meat" and "Extra Chicken" options
    if (this.isPizza()) {
      availableExtras = availableExtras.filter(extra => {
        const extraName = typeof extra === 'string' ? extra : extra.name
        return extraName !== 'Extra Meat' && extraName !== 'Extra Chicken'
      })
    }

    return {
      showSize: hasCustomSizes || (this.isPizza() && this.item.sizes) || (this.isPasta() && this.item.sizes) || (this.isWings() && this.item.sizes),
      showFlavor: hasCustomFlavors || (this.isPizzaSlice() && this.item.flavors) || (this.isDrink() && this.item.availableFlavors),
      showSauce: hasAdminSauces, // Removed this.isPizza() and this.isCalzone() to disable sauce for pizzas and calzones
      showCrust: this.isPizza() || hasAdminCrusts, // Removed this.isCalzone() to disable crust for calzones
      showCheese: this.isPizzaSlice() || hasAdminCheeses, // Removed this.isPizza() and this.isCalzone() to disable cheese for pizzas and calzones
      showToppings: this.isPizza() || this.isPizzaSlice() || this.isCalzone() || this.isSalad() || hasAdminToppings,
      showExtras: this.isPizza() || this.isPizzaSlice() || this.isPasta() || this.isSub() || hasAdminExtras, // Removed this.isCalzone() to disable extras for calzones
      showDressing: this.isSalad() || hasAdminDressings,
      showPreparation: this.isPizza() || this.isPizzaSlice() || hasAdminPreparations,
      showCookingStyle: this.isPizza() || this.isPizzaSlice(), // Show cooking style for pizzas and pizza slices
      showSpecialInstructions: true, // Enable for all items
      maxToppings: this.isCalzone() ? 4 : undefined,
      availableSizes: hasCustomSizes ? this.item.sizes : this.item.sizes,
      availableFlavors: hasCustomFlavors ? this.item.flavors : (this.isDrink() && this.item.availableFlavors) ? this.item.availableFlavors : this.item.flavors,
      availableSauces: hasAdminSauces ? this.item.availableSauces : buildYourOwnSauceOptions,
      availableCrusts: hasAdminCrusts ? this.item.availableCrusts : crustOptions,
      availableCheeses: hasAdminCheeses ? this.item.availableCheeses : displayCheeseOptions,
      availableToppings: availableToppings,
      availableExtras: availableExtras,
      availableDressings: hasAdminDressings ? this.item.availableDressings : saladDressingOptions,
      availablePreparations: hasAdminPreparations ? this.item.availablePreparations : preparationOptions,
      availableCookingStyles: preparationOptions, // Use the same options as preparation for cooking style
      thickCrustPrice: sizeUI.thickCrustPrice
    }
  }

  // State management methods
  updateState(updates: Partial<ItemCustomizationState>): void {
    this.state = { ...this.state, ...updates }
  }

  getState(): ItemCustomizationState {
    return { ...this.state }
  }

  // Size management for wings (multiple sizes)
  toggleSize(size: string): void {
    if (this.isWings() && this.item?.allowMultipleSizes) {
      if (this.state.selectedSizes.includes(size)) {
        const newSizes = this.state.selectedSizes.filter(s => s !== size)
        this.updateState({ selectedSizes: newSizes })
      } else {
        this.updateState({
          selectedSizes: [...this.state.selectedSizes, size]
        })
      }
    } else {
      // Single size selection for other items
      this.updateState({ selectedSize: size })
    }
  }

  // Topping management
  toggleTopping(topping: string): void {
    if (this.state.selectedToppings.includes(topping)) {
      const newToppings = this.state.selectedToppings.filter(t => t !== topping)
      const newApplication = { ...this.state.toppingApplication }
      delete newApplication[topping]
      this.updateState({
        selectedToppings: newToppings,
        toppingApplication: newApplication
      })
    } else {
      this.updateState({
        selectedToppings: [...this.state.selectedToppings, topping],
        toppingApplication: { ...this.state.toppingApplication, [topping]: 'whole' }
      })
    }
  }

  updateToppingApplication(topping: string, application: ToppingApplication): void {
    this.updateState({
      toppingApplication: { ...this.state.toppingApplication, [topping]: application }
    })
  }

  // Premium option management
  togglePremiumCrust(premiumCrust: string): void {
    if (this.state.selectedPremiumCrust === premiumCrust) {
      this.updateState({ selectedPremiumCrust: "" })
    } else {
      this.updateState({ selectedPremiumCrust: premiumCrust })
    }
  }

  togglePremiumCheese(premiumCheese: string): void {
    if (this.state.selectedPremiumCheese === premiumCheese) {
      this.updateState({ selectedPremiumCheese: "" })
    } else {
      this.updateState({ selectedPremiumCheese: premiumCheese })
    }
  }

  togglePremiumSauce(premiumSauce: string): void {
    if (this.state.selectedPremiumSauce === premiumSauce) {
      this.updateState({ selectedPremiumSauce: "" })
    } else {
      this.updateState({ selectedPremiumSauce: premiumSauce })
    }
  }

  togglePremiumTopping(premiumTopping: string): void {
    if (this.state.selectedPremiumToppings.includes(premiumTopping)) {
      const newToppings = this.state.selectedPremiumToppings.filter(t => t !== premiumTopping)
      this.updateState({ selectedPremiumToppings: newToppings })
    } else {
      this.updateState({
        selectedPremiumToppings: [...this.state.selectedPremiumToppings, premiumTopping]
      })
    }
  }

  togglePremiumExtra(premiumExtra: string): void {
    if (this.state.selectedPremiumExtras.includes(premiumExtra)) {
      const newExtras = this.state.selectedPremiumExtras.filter(e => e !== premiumExtra)
      this.updateState({ selectedPremiumExtras: newExtras })
    } else {
      this.updateState({
        selectedPremiumExtras: [...this.state.selectedPremiumExtras, premiumExtra]
      })
    }
  }

  // Extra management
  toggleExtra(extra: string): void {
    const newExtras = this.state.selectedExtras.includes(extra)
      ? this.state.selectedExtras.filter(e => e !== extra)
      : [...this.state.selectedExtras, extra]
    this.updateState({ selectedExtras: newExtras })
  }

  // Price calculation
  calculateTotalPrice(): number {
    if (!this.item) return 0
    
    // For drinks with multiple flavors, calculate price for each selected flavor
    if (this.isDrink() && this.state.selectedFlavors && this.state.selectedFlavors.length > 0) {
      let totalPrice = 0
      this.state.selectedFlavors.forEach(flavorName => {
        const flavor = this.item.availableFlavors?.find((f: any) => f.name === flavorName)
        if (flavor) {
          totalPrice += flavor.price || this.item.basePrice || 0
        }
      })
      return totalPrice * this.state.selectedQuantity
    }
    
    // For wings with multiple sizes, calculate price for each selected size
    if (this.isWings() && this.state.selectedSizes && this.state.selectedSizes.length > 0) {
      let totalPrice = 0
      this.state.selectedSizes.forEach(sizeName => {
        const size = this.item.sizes?.find((s: any) => s.name === sizeName)
        if (size) {
          totalPrice += size.price || 0
        }
      })
      return totalPrice * this.state.selectedQuantity
    }
    
    // Calculate base price using existing logic
    const basePrice = computeItemPrice(this.item, {
      size: this.state.selectedSize,
      flavor: this.state.selectedFlavor,
      cheese: this.state.selectedCheese,
      crust: this.state.selectedCrust,
      toppings: this.state.selectedToppings,
      toppingApplication: this.state.toppingApplication,
      extras: this.state.selectedExtras,
    })
    
    
    
    // Add premium option prices
    let premiumPrice = 0
    
    // Premium Crust
    if (this.state.selectedPremiumCrust && this.item.premiumCrustOptions) {
      const premiumCrust = this.item.premiumCrustOptions.find((option: any) => option.name === this.state.selectedPremiumCrust)
      if (premiumCrust && premiumCrust.prices) {
        const sizeKey = getMappedSizeKey(this.state.selectedSize, this.isPizza())
        const crustPrice = premiumCrust.prices[sizeKey] || 0
        premiumPrice += crustPrice
        
      }
    }
    
    // Premium Cheese
    if (this.state.selectedPremiumCheese && this.item.premiumCheeseOptions) {
      const premiumCheese = this.item.premiumCheeseOptions.find((option: any) => option.name === this.state.selectedPremiumCheese)
      if (premiumCheese && premiumCheese.prices) {
        const sizeKey = getMappedSizeKey(this.state.selectedSize, this.isPizza())
        const cheesePrice = premiumCheese.prices[sizeKey] || 0
        premiumPrice += cheesePrice
        
      }
    }
    
    // Premium Sauce
    if (this.state.selectedPremiumSauce && this.item.premiumSauceOptions) {
      const premiumSauce = this.item.premiumSauceOptions.find((option: any) => option.name === this.state.selectedPremiumSauce)
      if (premiumSauce && premiumSauce.prices) {
        const sizeKey = getMappedSizeKey(this.state.selectedSize, this.isPizza())
        premiumPrice += premiumSauce.prices[sizeKey] || 0
      }
    }
    
    // Premium Toppings
    if (this.state.selectedPremiumToppings.length > 0 && this.item.premiumToppingsOptions) {
      this.state.selectedPremiumToppings.forEach((toppingName: string) => {
        const premiumTopping = this.item.premiumToppingsOptions.find((option: any) => option.name === toppingName)
        if (premiumTopping && premiumTopping.prices) {
          const sizeKey = getMappedSizeKey(this.state.selectedSize, this.isPizza())
          premiumPrice += premiumTopping.prices[sizeKey] || 0
        }
      })
    }
    
    // Premium Extras
    if (this.state.selectedPremiumExtras.length > 0 && this.item.premiumExtrasOptions) {
      this.state.selectedPremiumExtras.forEach((extraName: string) => {
        const premiumExtra = this.item.premiumExtrasOptions.find((option: any) => option.name === extraName)
        if (premiumExtra && premiumExtra.prices) {
          const sizeKey = getMappedSizeKey(this.state.selectedSize, this.isPizza())
          premiumPrice += premiumExtra.prices[sizeKey] || 0
        }
      })
    }
    
    
    
    return basePrice + premiumPrice
  }

  // Validation
  validateCustomization(): { isValid: boolean; errorMessage?: string } {
    if (this.isPizzaSlice() && !this.state.selectedFlavor) {
      return { isValid: false, errorMessage: "Please select a flavor for your pizza slice" }
    }

    if (this.isPizza() && !this.state.selectedSize) {
      return { isValid: false, errorMessage: "Please select your size" }
    }

    if (this.isPasta() && !this.state.selectedSize) {
      return { isValid: false, errorMessage: "Please select your size" }
    }

    if (this.isWings() && this.state.selectedSizes.length === 0) {
      return { isValid: false, errorMessage: "Please select at least one size for your wings" }
    }

    // Removed calzone filling requirement - users can now order calzone without fillings

    if (this.isSalad() && !this.state.selectedDressing) {
      return { isValid: false, errorMessage: "Please select a dressing for your salad" }
    }

    return { isValid: true }
  }

  // Create customized item
  createCustomizedItem(): CartItem | null {
    const validation = this.validateCustomization()
    if (!validation.isValid) {
      throw new Error(validation.errorMessage)
    }

    const baseItem = { ...this.item }
    const price = this.calculateTotalPrice()

    if (this.isPizzaSlice()) {
      return {
        ...baseItem,
        flavor: this.state.selectedFlavor,
        cheese: this.state.selectedCheese,
        toppings: this.state.selectedToppings,
        extras: this.state.selectedExtras,
        specialInstructions: this.state.specialInstructions,
        price,
        name: `Pizza Slice - ${this.state.selectedFlavor}`,
        toppingApplication: this.state.toppingApplication,
        quantity: this.state.selectedQuantity,
        cookingStyle: this.state.selectedCookingStyle,
      }
    } else if (this.isPizza()) {
      return {
        ...baseItem,
        size: this.state.selectedSize,
        toppings: this.state.selectedToppings,
        sauce: this.state.selectedSauce,
        crust: this.state.selectedCrust,
        preparation: this.state.selectedPreparation,
        cookingStyle: this.state.selectedCookingStyle,
        cheese: this.state.selectedCheese,
        extras: this.state.selectedExtras,
        specialInstructions: this.state.specialInstructions,
        price,
        toppingApplication: this.state.toppingApplication,
        quantity: this.state.selectedQuantity,
        // Premium options
        selectedPremiumCrust: this.state.selectedPremiumCrust,
        selectedPremiumCheese: this.state.selectedPremiumCheese,
        selectedPremiumSauce: this.state.selectedPremiumSauce,
        selectedPremiumToppings: this.state.selectedPremiumToppings,
        selectedPremiumExtras: this.state.selectedPremiumExtras,
      }
    } else if (this.isCalzone()) {
      return {
        ...baseItem,
        toppings: this.state.selectedToppings,
        specialInstructions: this.state.specialInstructions,
        price,
        quantity: this.state.selectedQuantity,
      }
    } else if (this.isSalad()) {
      return {
        ...baseItem,
        dressing: this.state.selectedDressing,
        toppings: this.state.selectedToppings,
        specialInstructions: this.state.specialInstructions,
        price,
        quantity: this.state.selectedQuantity,
      }
    } else if (this.isPasta()) {
      return {
        ...baseItem,
        size: this.state.selectedSize,
        extras: this.state.selectedExtras,
        specialInstructions: this.state.specialInstructions,
        price,
        quantity: this.state.selectedQuantity,
      }
    } else if (this.isWings()) {
      return {
        ...baseItem,
        size: this.state.selectedSizes.join(', '), // Join multiple sizes for display
        sizes: this.state.selectedSizes, // Store individual sizes
        price,
        quantity: this.state.selectedQuantity,
      }
    } else if (this.isSides() || this.isDrink()) {
      return {
        ...baseItem,
        flavor: this.state.selectedFlavor,
        flavors: this.state.selectedFlavors,
        price,
        quantity: this.state.selectedQuantity,
      }
    } else {
      // For new products or items without specific category, include all customization details
      return {
        ...baseItem,
        size: this.state.selectedSize,
        toppings: this.state.selectedToppings,
        sauce: this.state.selectedSauce,
        crust: this.state.selectedCrust,
        preparation: this.state.selectedPreparation,
        cheese: this.state.selectedCheese,
        extras: this.state.selectedExtras,
        specialInstructions: this.state.specialInstructions,
        price,
        toppingApplication: this.state.toppingApplication,
        quantity: this.state.selectedQuantity,
        // Premium options
        selectedPremiumCrust: this.state.selectedPremiumCrust,
        selectedPremiumCheese: this.state.selectedPremiumCheese,
        selectedPremiumSauce: this.state.selectedPremiumSauce,
        selectedPremiumToppings: this.state.selectedPremiumToppings,
        selectedPremiumExtras: this.state.selectedPremiumExtras,
      }
    }
  }

  // Get pricing information for display
  getPricingInfo(): any {
    const config = this.getCustomizationConfig()
    const price = this.calculateTotalPrice()

    return {
      basePrice: this.item.basePrice,
      totalPrice: price,
      sizePrice: config.showSize && this.state.selectedSize ?
        this.item.sizes?.find((s: any) => s.name === this.state.selectedSize)?.price : null,
      flavorPrice: config.showFlavor && this.state.selectedFlavor ?
        this.item.flavors?.find((f: any) => f.name === this.state.selectedFlavor)?.price : null,
      toppings: this.state.selectedToppings.map(topping => {
        const portion = this.state.toppingApplication[topping] || 'whole'
        let basePrice = 2.00

        // Check if this is an admin-created topping with size-based pricing
        const adminTopping = this.item.availableToppings?.find((t: any) => (t.name || t) === topping)
        if (adminTopping && adminTopping.prices) {
          // Use admin-defined size-based pricing
          const sizeKey = this.isPizza() ? getToppingPriceSizeKey(this.state.selectedSize) : getSizeKey(this.state.selectedSize)
          basePrice = adminTopping.prices[sizeKey] || adminTopping.prices.medium || 2.00
        } else {
          // Use default pricing logic
          basePrice = toppingPricing[this.state.selectedSize as keyof typeof toppingPricing] || 2.00

          if (topping === "Fresh Mozzarella") {
            basePrice = 4.00 // Default fresh mozzarella price
          }
        }

        const portionMultiplier = (portion === 'left' || portion === 'right') ? 0.5 : 1
        const actualPrice = basePrice * portionMultiplier

        return {
          name: topping,
          portion,
          price: actualPrice
        }
      }),
      extras: this.state.selectedExtras.map(extra => {
        // Check if this is an admin-created extra with size-based pricing
        const adminExtra = this.item.availableExtras?.find((e: any) => (e.name || e) === extra)
        if (adminExtra) {
          // Special handling for pasta pan sizes
          if (this.isPasta() && adminExtra.panPrice && this.state.selectedSize && (this.state.selectedSize.includes('Pan') || this.state.selectedSize.includes('pan'))) {
            return {
              name: extra,
              price: adminExtra.panPrice
            }
          }
          // Use regular price for regular size or if no panPrice
          return {
            name: extra,
            price: adminExtra.price || 0
          }
        } else {
          // Use default pricing logic
          const extraOption = extraOptions.find(opt => opt.name === extra)
          return {
            name: extra,
            price: extraOption?.price || 0
          }
        }
      }),
      specialCrustPrice: 0, // Special crust pricing removed
      veganCheesePrice: this.state.selectedCheese === "Vegan Cheese" ?
        (() => {
          const sizeKey = this.state.selectedSize?.includes("Small") ? "small" :
            this.state.selectedSize?.includes("Medium") ? "medium" :
              this.state.selectedSize?.includes("Large") ? "large" : "xlarge"
          return cheesePricing[this.state.selectedCheese as keyof typeof cheesePricing]?.[sizeKey as keyof typeof cheesePricing[keyof typeof cheesePricing]] || 0
        })() : 0
    }
  }
}

// Utility functions for common operations
export const createItemCustomizationService = (item: any, initialState?: Partial<ItemCustomizationState>) => {
  return new ItemCustomizationService(item, initialState)
}

export const getItemTypeChecks = (item: any) => ({
  isPizza: () => isPizzaCategory(item),
  isPizzaSlice: () => isPizzaSliceCategory(item),
  isCalzone: () => isCalzoneCategory(item),
  isSalad: () => isSaladCategory(item),
  isAppetizer: () => isAppetizerCategory(item),
  isWings: () => item?.category === 'wings',
  isGyro: () => isGyroCategory(item),
  isPasta: () => isPastaCategory(item),
  isSub: () => isSubCategory(item),
  isSides: () => isSidesCategory(item),
  isDrink: () => isDrinkCategory(item),
})

// Helper function to map UI size names to pricing keys
export const getMappedSizeKey = (size?: string, isPizzaItem: boolean = false): 'small' | 'medium' | 'large' | 'extraLarge' | 'kingKong' => {
  const name = size || ''
  
  
  // More flexible matching for different size name formats
  const lowerName = name.toLowerCase()
  
  if (lowerName.includes('small') || lowerName.includes('12')) return 'small'
  if (lowerName.includes('medium') || lowerName.includes('14')) return 'medium'
  if (lowerName.includes('king kong') || lowerName.includes('24')) return 'kingKong'
  if (lowerName.includes('extra large') || lowerName.includes('xl') || lowerName.includes('18')) return 'extraLarge'
  if (lowerName.includes('large') || lowerName.includes('16')) return 'large'
  
  return 'medium' // Default fallback
}

// Helper function to get topping price based on size and item type
export const getMappedToppingPrice = (toppingName: string, selectedSize: string, isPizzaItem: boolean, item: any): number => {
  const sizeKey = getMappedSizeKey(selectedSize, isPizzaItem)
  
  // Check premium toppings first
  const premiumTopping = item?.premiumToppingsOptions?.find((t: any) => t.name === toppingName)
  if (premiumTopping && premiumTopping.prices) {
    return premiumTopping.prices[sizeKey] || premiumTopping.prices.medium || 2.00
  }
  
  // Check regular admin toppings
  const adminTopping = item?.availableToppings?.find((t: any) => (t.name || t) === toppingName)
  if (adminTopping && adminTopping.prices) {
    return adminTopping.prices[sizeKey] || adminTopping.prices.medium || 2.00
  }

  // Default pricing logic
  if (toppingName === "Fresh Mozzarella") {
    return freshMozzarellaPricing[selectedSize as keyof typeof freshMozzarellaPricing] || 4.00
  }
  return toppingPricing[selectedSize as keyof typeof toppingPricing] || 2.00
}
