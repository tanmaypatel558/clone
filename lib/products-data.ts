// Product data for the pizza app
// This file contains all the menu items and their configurations

import { getMappedSizeKey } from './item-customization'


// Pizza topping options with size-based pricing
export const pizzaToppingOptions = [
  { name: "Anchovies", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Bacon", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Canadian Bacon", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Chicken", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Ground Beef", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Ham", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Italian Sausage", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Mexican Chorizo", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Pepperoni", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Salami", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Shrimp", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Artichokes", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Bell Pepper", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Black Olives", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Broccoli", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Dried Basil", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Fresh Mushrooms", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Fresh Tomatoes", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Garlic", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Green Onion", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Jalapeños", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Onion", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Pineapple", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Spinach", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Sun-dried Tomatoes", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Fresh Mozzarella", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Feta Cheese", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Parmesan Cheese", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Barbeque Sauce", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Buffalo Sauce", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Pesto Sauce", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "Red Sauce", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
  { name: "White Sauce", prices: { small: 0.99, medium: 1.59, large: 1.99, extraLarge: 2.99, kingKong: 3.99 } },
]

// Default products data for the homepage
export const defaultPizzas: any[] = [
  {
    id: 100,
    name: "Build Your Own Pizza",
    description: "Choose your size, sauce, cheese, and toppings.",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Cheese Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 11.99 },
      { name: "Medium/14 inch", price: 14.99 },
      { name: "Large/16 inch", price: 17.99 },
      { name: "Extra Large/18 inch", price: 24.99 },
      { name: "King Kong/24 inch", price: 39.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 101,
    name: "Cheese Pizza",
    description: "Red sauce, mozzarella cheese",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Cheese Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 11.99 },
      { name: "Medium/14 inch", price: 14.99 },
      { name: "Large/16 inch", price: 17.99 },
      { name: "Extra Large/18 inch", price: 24.99 },
      { name: "King Kong/24 inch", price: 39.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 102,
    name: "Pepperoni Pizza",
    description: "Red sauce, mozzarella, pepperoni",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Pepperoni Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 12.98 },
      { name: "Medium/14 inch", price: 16.58 },
      { name: "Large/16 inch", price: 19.98 },
      { name: "Extra Large/18 inch", price: 27.98 },
      { name: "King Kong/24 inch", price: 43.98 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  // Specialty pizzas (mapped: 12->menu 12, 14->menu 14, 16->menu 18, 18->menu 24)
  {
    id: 110,
    name: "Afghani Pizza",
    description: "Black olives, mushrooms, bell peppers, red onions, tomatoes, fresh garlic, jalapeños, ground beef",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Afghani Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 111,
    name: "All Meat Pizza",
    description: "Pepperoni, salami, ham, Italian sausage, linguica, ground beef",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/All Meat Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 112,
    name: "Buffalo, Chicken & Bacon Pizza",
    description: "Buffalo sauce, chicken breast, red onions, bacon bits, green onions",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/All Meat Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 113,
    name: "Combination Pizza",
    description: "Salami, pepperoni, Italian sausage, ham, black olives, mushrooms, bell peppers",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
      image: "/images/menu/pizza/Combination Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 114,
    name: "Mexican Style Pizza",
    description: "Mexican chorizo, green onions, jalapeños, pineapple, pepperoni, ham",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Mexican Style Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 115,
    name: "Hawaiian Pizza",
    description: "Canadian bacon, pineapple, extra cheese",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Hawaiian Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 116,
    name: "L.A. Super Combo Pizza",
    description: "Salami, pepperoni, Italian sausage, mushrooms, linguica, feta, fresh garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/L.A. Super Combo Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 117,
    name: "Pesto Shrimp Pizza",
    description: "Pesto, sun-dried tomato, garlic, shrimp, onion, mushroom",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Pesto Shrimp Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 118,
    name: "Barbeque Chicken Pizza",
    description: "BBQ sauce, chicken, red onions",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Barbeque Chicken Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 119,
    name: "Buffalo Chicken Pizza",
    description: "Buffalo sauce, chicken breast, red and green onions",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Buffalo Chicken Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 120,
    name: "Chicken Alfredo Pizza",
    description: "White alfredo, chicken, onion, tomato",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Chicken Alfredo Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 121,
    name: "Chicken Tikkah Pizza",
    description: "Mild spicy buffalo, grilled chicken, green onion, bell pepper",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Chicken Tikka pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 122,
    name: "Chipotle Pizza",
    description: "Homemade hot sauce, chicken, jalapeño, tomato",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Mexican Style Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 123,
    name: "Garlic Chicken Pizza",
    description: "Red sauce, chicken breast, mushrooms, green onions, tomatoes, fresh garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Greek Spinach Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 124,
    name: "Gourmet Chicken Pizza",
    description: "Garlic white sauce, chicken, mushroom, onion, garlic, tomato",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Gourmet Chicken Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 125,
    name: "Indian Specialty Pizza",
    description: "Indian hot sauce, grilled chicken, diced tomato, green onions, fresh garlic, jalapeño",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Indian Specialty Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 126,
    name: "Pesto Chicken Pizza",
    description: "Pesto, mushrooms, onions, garlic, chicken, tomatoes",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Pesto Chicken Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 127,
    name: "Tuscany Delight Pizza",
    description: "Marinara, bell pepper, chicken, onion, mushroom, garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Tuscany Delight Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 128,
    name: "White Chicken Pizza",
    description: "White sauce, chicken, onion, bell pepper, green onion",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/White Chicken Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 129,
    name: "All Green Pizza",
    description: "Pesto, spinach, broccoli, artichokes, green onions, bell peppers, fresh garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/All Green Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price:  13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 130,
    name: "Greek Spinach Pizza",
    description: "Garlic white sauce, feta & mozzarella, mushrooms, red onions, spinach, tomatoes",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Greek Spinach Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 131,
    name: "Greek Style Pizza",
    description: "Marinara, mozzarella & feta, garlic, tomato",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Greek Style Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 132,
    name: "Margherita Pizza",
    description: "Red sauce, mozzarella, basil, diced tomatoes, fresh garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Margherita Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
  {
    id: 133,
    name: "Vegetarian Pizza",
    description: "Black olives, mushrooms, bell peppers, red onions, tomatoes, fresh garlic",
    category: "pizza",
    type: "customizable",
    label: "Pizza",
    image: "/images/menu/pizza/Vegetarian Pizza.jpg",
    sizes: [
      { name: "Small/12 inch", price: 13.99 },
      { name: "Medium/14 inch", price: 24.99 },
      { name: "Large/16 inch", price: 29.99 },
      { name: "Extra Large/18 inch", price: 34.99 },
      { name: "King Kong/24 inch", price: 49.99 },
    ],
    availableToppings: pizzaToppingOptions,
  },
]

// Salad helper arrays
export const saladDressingOptions: string[] = ["Ranch","Blue Cheese","Italian","Balsamic Vinaigrette"]

// Salad topping options with flat $1.99 pricing
export const saladToppingOptions = [
  { name: "Anchovies", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Bacon", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Canadian Bacon", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Chicken", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Ground Beef", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Ham", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Italian Sausage", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Mexican Chorizo", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Pepperoni", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Salami", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Shrimp", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Artichokes", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Bell Pepper", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Black Olives", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Broccoli", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Dried Basil", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Fresh Mushrooms", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Fresh Tomatoes", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Garlic", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Green Onion", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Jalapeños", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Onion", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Pineapple", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Spinach", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Sun-dried Tomatoes", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Mozzarella Cheese", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Feta Cheese", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
  { name: "Parmesan Cheese", prices: { small: 1.99, medium: 1.99, large: 1.99, extraLarge: 1.99, kingKong: 1.99 } },
]

// Salads
export const defaultSalads = [
  { 
    id: 200, 
    name: "House Salad", 
    description: "Romaine, bell peppers, tomatoes, onions", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 7.99,
    image: "/images/menu/salads/House Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
  { 
    id: 201, 
    name: "Caesar Salad", 
    description: "Romaine, croutons, parmesan, Caesar dressing", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 7.99,
    image: "/images/menu/salads/Caesar Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
  { 
    id: 202, 
    name: "Baby Mix Greens Salad", 
    description: "Mixed greens, apples, walnuts, almonds, feta, balsamic vinaigrette", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 7.99,
    image: "/images/menu/salads/Baby Mix Greens Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
  { 
    id: 203, 
    name: "Antipasto Salad", 
    description: "Ham, salami, peppers, olives, onions, tomatoes, mozzarella", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 9.99,
    image: "/images/menu/salads/Antipasto Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
  { 
    id: 204, 
    name: "Greek Salad", 
    description: "Romaine, tomatoes, olives, cucumber, red onions, feta, Italian dressing", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 7.99,
    image: "/images/menu/salads/Greek Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
  { 
    id: 205, 
    name: "Spinach Salad", 
    description: "Spinach, bacon, cranberries, feta, balsamic vinaigrette", 
    category: "salad", 
    type: "customizable", 
    label: "Salad",
    basePrice: 7.99,
    image: "/images/menu/salads/Spinach Salad.jpg",
    availableToppings: saladToppingOptions,
    availableDressings: saladDressingOptions
  },
]

// Subs
export const defaultSubs = [
  { id: 300, name: "Meatball Parmesan Sandwich", description: "Marinara, meatballs, parmesan, mozzarella", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Meatball Parmesan Sandwich.jpg", basePrice: 10.99, 
    },
  { id: 301, name: "Chicken Parmesan Sandwich", description: "Breaded chicken, marinara, parmesan, mozzarella", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Chicken Parmesan Sandwich.jpg", basePrice: 10.99, 
    },
  { id: 302, name: "Pesto Chicken Sandwich", description: "Chicken, pesto, tomatoes, red onions, mozzarella", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Pesto Chicken Sandwich.jpg", basePrice: 10.99, 
    },
  { id: 303, name: "Southwest Chicken Sandwich", description: "Chicken, mushrooms, peppers, onions, marinara, mozzarella", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Southwest Chicken Sandwich.jpg", basePrice: 11.99, 
    },
  { id: 304, name: "Cajun Sausage Sandwich", description: "Andouille sausage, mushrooms, onions, peppers, marinara, mozzarella", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Cajun Sausage Sandwich.jpg", basePrice: 10.99, 
    },
  { id: 305, name: "Italian Sandwich", description: "Pepperoni, salami, ham, Italian dressing, tomatoes, onions", category: "subs", type: "customizable", label: "Sandwich",
    image: "/images/menu/sandwiches/Italian Sandwich.jpg", basePrice: 11.99, 
    },
]

// Pasta
export const defaultPasta = [
  { 
    id: 400, 
    name: "Chicken Penne Alfredo", 
    description: "Penne, chicken, mushrooms, alfredo sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Chicken Penne Alfredo.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 401, 
    name: "Tortellini", 
    description: "Seven cheese tortellini, creamy white sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Tortellini.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 402, 
    name: "Pasta Primavera", 
    description: "Penne, mushrooms, peppers, onions, garlic, tomatoes, red sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Pasta Primavera.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 403, 
    name: "Spicy Meatball Pasta", 
    description: "Penne, meatballs, basil, spicy buffalo sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Spicy Meatball Pasta.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 404, 
    name: "Cheese Ravioli", 
    description: "Ravioli, mushrooms, traditional red sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Cheese Ravioli.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 405, 
    name: "Spaghetti with Meat Ball", 
    description: "Red sauce, spaghetti, meatballs, mozzarella. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Spaghetti with Meat Ball.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
  { 
    id: 406, 
    name: "Jambalaya Pasta", 
    description: "Penne, cajun sausage, chicken, shrimp, peppers, onion, mushrooms, cajun tomato sauce. Pasta Dishes are served with Bread Sticks", 
    category: "pasta", 
    type: "customizable", 
    label: "Pasta",
    image: "/images/menu/pasta/Jambalaya Pasta.jpg",
    basePrice: 14.99, 
    availableSauces: ["Alfredo", "Tomato", "Marinara", "Parmesan Cream", "Pesto"],
    sizes: [
      { name: "Regular", price: 14.99 },
      { name: "Half Pan (6-8 people)", price: 44.97 },
      { name: "Full Pan (10-15 people)", price: 119.92 }
    ],
    availableExtras: [
      { name: "Extra Meat", price: 2.00, panPrice: 9.99 },
      { name: "Extra Chicken", price: 2.00, panPrice: 9.99 }
    ]
  },
]

// wings - Wing Flavors Only
export const defaultwings = [
  { id: 520, name: "Teriyaki Wings", description: "Sweet and savory teriyaki", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Teriyaki Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 521, name: "Buffalo Wings", description: "Classic spicy buffalo", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Buffalo Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 522, name: "Barbeque Wings", description: "Smoky BBQ glaze", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Barbeque Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 523, name: "Mango Habanero Wings", description: "Sweet and spicy", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Mango Habanero Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 524, name: "Lemon Pepper Wings", description: "Zesty dry rub", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Lemon Pepper Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 525, name: "Honey Garlic Wings", description: "Sweet and savory", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Honey Garlic Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
  { id: 526, name: "Plain Wings", description: "Crispy, no sauce", category: "wings", type: "customizable", label: "Wings",
    image: "/images/menu/wings/Plain Wings.jpg", sizes: [
    { name: "8 pieces", price: 10.99 },
    { name: "16 pieces", price: 20.98 },
    { name: "24 pieces", price: 30.97 },
    { name: "32 pieces", price: 40.96 },
    { name: "50 pieces", price: 50.95 },
    { name: "100 pieces", price: 100.90 },
  ], allowMultipleSizes: true },
]

// Desserts
export const defaultDesserts = [
  { id: 600, name: "Tiramisu Cake", description: "Classic Italian layered dessert", category: "desserts", type: "customizable", label: "Dessert",
    image: "/images/menu/desserts/Tiramisu Cake.jpg", basePrice: 4.99 },
  { id: 601, name: "New York Cheese Cake", description: "Rich and creamy cheesecake", category: "desserts", type: "customizable", label: "Dessert",
    image: "/images/menu/desserts/New York Cheese Cake.jpg", basePrice: 4.99 },
  { id: 602, name: "Chocolate Mousse Cake", description: "Decadent chocolate mousse", category: "desserts", type: "customizable", label: "Dessert",
    image: "/images/menu/desserts/Chocolate Mousse Cake.jpg", basePrice: 4.99 },
  { id: 603, name: "Strawberry Cheese Cake", description: "Cheesecake with strawberry swirl", category: "desserts", type: "customizable", label: "Dessert",
    image: "/images/menu/desserts/Strawberry Cheese Cake.jpg", basePrice: 4.99 },
]


// Calzone topping options with $1.99 pricing
export const calzoneToppingOptions = [
  { name: "Anchovies", prices: { medium: 1.99 } },
  { name: "Bacon", prices: { medium: 1.99 } },
  { name: "Canadian Bacon", prices: { medium: 1.99 } },
  { name: "Chicken", prices: { medium: 1.99 } },
  { name: "Ground Beef", prices: { medium: 1.99 } },
  { name: "Ham", prices: { medium: 1.99 } },
  { name: "Italian Sausage", prices: { medium: 1.99 } },
  { name: "Mexican Chorizo", prices: { medium: 1.99 } },
  { name: "Pepperoni", prices: { medium: 1.99 } },
  { name: "Salami", prices: { medium: 1.99 } },
  { name: "Shrimp", prices: { medium: 1.99 } },
  { name: "Artichokes", prices: { medium: 1.99 } },
  { name: "Bell Pepper", prices: { medium: 1.99 } },
  { name: "Black Olives", prices: { medium: 1.99 } },
  { name: "Broccoli", prices: { medium: 1.99 } },
  { name: "Dried Basil", prices: { medium: 1.99 } },
  { name: "Fresh Mushrooms", prices: { medium: 1.99 } },
  { name: "Fresh Tomatoes", prices: { medium: 1.99 } },
  { name: "Garlic", prices: { medium: 1.99 } },
  { name: "Green Onion", prices: { medium: 1.99 } },
  { name: "Jalapeños", prices: { medium: 1.99 } },
  { name: "Onion", prices: { medium: 1.99 } },
  { name: "Pineapple", prices: { medium: 1.99 } },
  { name: "Spinach", prices: { medium: 1.99 } },
  { name: "Sun-dried Tomatoes", prices: { medium: 1.99 } },
  { name: "Shredded Mozzarella", prices: { medium: 1.99 } },
  { name: "Feta Cheese", prices: { medium: 1.99 } },
  { name: "Parmesan Cheese", prices: { medium: 1.99 } },
]

// Calzone
export const defaultCalzone = [
  // Build your own
  { id: 720, name: "Build Your Own Calzone", description: "Choose your fillings (extra toppings $1.99 each)", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Build Your Own Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  // Preset calzones
  { id: 700, name: "Bacon Cheese Burger Calzone", description: "Ground beef, onions, bacon & mozzarella", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Bacon Cheese Burger Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 701, name: "Afghani Calzone", description: "Olives, mushrooms, peppers, onions, tomatoes, garlic, jalapeños, ground beef, mozzarella", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Afghani Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 702, name: "All Meat Calzone", description: "Pepperoni, salami, ham, Italian sausage, linguica, ground beef, extra cheese, red sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/All Meat Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 703, name: "Buffalo, Chicken & Bacon Calzone", description: "Chicken, red onions, bacon bits, green onions, buffalo sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Buffalo, Chicken & Bacon Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 704, name: "Combination Calzone", description: "Salami, pepperoni, Italian sausage, ham, olives, mushrooms, peppers", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Combination Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 705, name: "Hawaiian Pizza Calzone", description: "Canadian bacon, pineapple, extra cheese, red sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Hawaiian Pizza Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 706, name: "L.A. Super Combo Calzone", description: "Salami, pepperoni, Italian sausage, mushrooms, linguica, feta, garlic, red sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/L.A. Super Combo Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 707, name: "Pesto Shrimp Calzone", description: "Pesto, sun-dried tomato, garlic, shrimp, onion, mozzarella, mushroom", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Pesto Shrimp Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 708, name: "BBQ Chicken Calzone", description: "Chicken and red onions over BBQ sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/BBQ Chicken Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 709, name: "Chicken Alfredo Calzone", description: "Chicken, onion, tomato, white alfredo, mozzarella", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Chicken Alfredo Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 710, name: "Chicken Tikkah Pizza Calzone", description: "Mild buffalo, green onion, bell pepper, grilled chicken", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Chicken Tikkah Pizza Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 711, name: "Chipotle Calzone", description: "Chicken, jalapeño, tomato, homemade hot sauce, mozzarella", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Chipotle Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 712, name: "Garlic Chicken Calzone", description: "Chicken, mushrooms, green onions, tomatoes, fresh garlic, red sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Garlic Chicken Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 713, name: "Gourmet Chicken Calzone", description: "Chicken, mushroom, onion, garlic, tomato, mozzarella, garlic white sauce", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Gourmet Chicken Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
  { id: 714, name: "Indian Specialty Calzone", description: "Indian hot sauce, mozzarella, diced tomato, green onions, garlic, jalapeño, grilled chicken", category: "calzone", type: "customizable", label: "Calzone",
    image: "/images/menu/calzone/Indian Specialty Calzone.jpg", basePrice: 17.99, availableToppings: calzoneToppingOptions,
    },
]

// Appetizers
export const defaultAppetizers = [
  { id: 500, name: "Bread Sticks", description: "Oven-baked bread sticks brushed with garlic butter and herbs ", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 6.99, image: "/images/menu/appetizers/Bread Sticks.jpg" },
  { id: 501, name: "Jalapeños Sticks", description: "Spicy bread sticks filled with jalapeños and cheese", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 10.99, image: "/images/menu/appetizers/Jalapeños Sticks.jpg" },
  { id: 502, name: "Pesto Sticks", description: "Bread sticks brushed with pesto sauce and sprinkled with cheese", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 10.99, image: "/images/menu/appetizers/Pesto Sticks.jpg" },
  { id: 503, name: "Cheesy Bread", description: "Bread layered with melted mozzarella cheese and baked golden", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 10.99, image: "/images/menu/appetizers/Cheesy Bread.jpg" },
  { id: 504, name: "Cheesy Garlic Bread", description: "Garlic bread topped with melted mozzarella cheese ", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 10.99, image: "/images/menu/appetizers/Cheesy Garlic Bread.jpg" },
  { id: 505, name: "Potato Skin", description: " 8 pieces of baked potato skins topped with cheese", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 8.99, image: "/images/menu/appetizers/Potato Skin.jpg" },
  { id: 506, name: "Side of Marinated Boneless Chicken", description: "Marinated boneless chicken pieces, served as a side", category: "appetizers", type: "customizable", label: "Appetizer",
    basePrice: 6.99, image: "/images/menu/appetizers/Side of Marinated Boneless Chicken.jpg" },
]

// Drinks
export const defaultDrinks = [
  { 
    id: 800, 
    name: "Soda Can", 
    description: "Coke, Sprite, Pepsi, Diet Pepsi, Mountain Dew, Dr. Pepper, Sierra Mist", 
    category: "drinks", 
    type: "beverage", 
    label: "Beverage",
    basePrice: 1.99,
    image: "/images/menu/Beverages/Soda Can.jpg",
    availableFlavors: [
      { name: "Coke", price: 1.99 },
      { name: "Sprite", price: 1.99 },
      { name: "Pepsi", price: 1.99 },
      { name: "Diet Pepsi", price: 1.99 },
      { name: "Mountain Dew", price: 1.99 },
      { name: "Dr. Pepper", price: 1.99 },
      { name: "Sierra Mist", price: 1.99 }
    ]
  },
  { 
    id: 801, 
    name: "Root Beer", 
    description: "", 
    category: "drinks", 
    type: "beverage", 
    label: "Beverage",
    basePrice: 1.99,
    image: "/images/menu/Beverages/Root Beer.jpg"
  },
  { 
    id: 802, 
    name: "Water", 
    description: "", 
    category: "drinks", 
    type: "beverage", 
    label: "Beverage",
    basePrice: 1.99,
    image: "/images/menu/Beverages/Water.jpg"
  },
  { 
    id: 803, 
    name: "2 Liter Soda", 
    description: "Coke, Sprite, Pepsi, Diet Pepsi, Mountain Dew, Dr. Pepper, Sierra Mist", 
    category: "drinks", 
    type: "beverage", 
    label: "Beverage",
    basePrice: 3.99,
    image: "/images/menu/Beverages/2 Liter Soda.jpg",
    availableFlavors: [
      { name: "Coke", price: 3.99 },
      { name: "Sprite", price: 3.99 },
      { name: "Pepsi", price: 3.99 },
      { name: "Diet Pepsi", price: 3.99 },
      { name: "Mountain Dew", price: 3.99 },
      { name: "Dr. Pepper", price: 3.99 },
      { name: "Sierra Mist", price: 3.99 }
    ]
  },
  { 
    id: 804, 
    name: "Jarritos", 
    description: "Pineapple, Mango, Strawberry, Fruit Punch", 
    category: "drinks", 
    type: "beverage", 
    label: "Beverage",
    basePrice: 2.99,
    image: "/images/menu/Beverages/Jarritos.jpg",
    availableFlavors: [
      { name: "Pineapple", price: 2.99 },
      { name: "Mango", price: 2.99 },
      { name: "Strawberry", price: 2.99 },
      { name: "Fruit Punch", price: 2.99 }
    ]
  },
]

// Slides Items (Sauces and Dressings)
export const defaultSlidesItems = [
  { id: 900, name: "Ranch Dressing", category: "slidesItems", type: "customizable", label: "Side Item", basePrice: 0.99 },
  { id: 901, name: "Red Sauce", category: "slidesItems", type: "customizable", label: "Side Item", basePrice: 0.99 },
  { id: 902, name: "Blue Cheese", category: "slidesItems", type: "customizable", label: "Side Item", basePrice: 0.99 },
]

// Configuration options
export const calzoneFillingOptions = [
  "Pepperoni","Salami","Ham","Italian Sausage","Linguica","Ground Beef","Chicken","Shrimp",
  "Black Olives","Mushrooms","Bell Pepper","Onion","Tomatoes","Fresh Garlic","Jalapeños","Pineapple",
  "Green Onion","Spinach","Artichokes","Sun-dried Tomatoes","Shredded Mozzarella","Feta Cheese","Parmesan Cheese"
]


export const toppingOptions: string[] = [
  "Anchovies","Bacon","Canadian Bacon","Chicken","Ground Beef","Ham","Italian Sausage","Mexican Chorizo","Pepperoni","Salami","Shrimp",
  "Artichokes","Bell Pepper","Black Olives","Broccoli","Dried Basil","Fresh Mushrooms","Fresh Tomatoes","Garlic","Green Onion","Jalapeños","Onion","Pineapple","Spinach","Sun-dried Tomatoes","Mozzarella Cheese","Feta Cheese","Parmesan Cheese",
  "Barbeque Sauce","Buffalo Sauce","Pesto Sauce","Red Sauce","White Sauce"
]

export const toppingPricing: Record<string, number> = {
  "Small/12 inch": 0.99,
  "Medium/14 inch": 1.59,
  "Large/16 inch": 1.99,
  "Extra Large/18 inch": 2.99,
  "King Kong/24 inch": 3.99,
}


// Thick crust pricing by pizza size
export const thickCrustPricing: Record<string, number> = {
  "Small/12 inch": 1.00,
  "Medium/14 inch": 1.59,
  "Large/16 inch": 1.99,
  "Extra Large/18 inch": 2.99,
  "King Kong/24 inch": 3.99,
}

export const sauceOptions: string[] = ["Barbeque Sauce","Buffalo Sauce","Pesto Sauce","Red Sauce","White Sauce"]

export const crustOptions: string[] = ["Regular","Thick","Crispy","Light Cook"]


export const preparationOptions: string[] = ["Regular Cook","Well Done","Light Cook","Take And Bake"]

export const cheeseOptions: string[] = ["Shredded Mozzarella","Feta Cheese","Parmesan Cheese","Vegan Cheese"]

export const pizzaSliceCheeseOptions: string[] = ["Shredded Mozzarella","Feta Cheese","Parmesan Cheese","Vegan Cheese"]

export const cheesePricing: Record<string, any> = {
  "Vegan Cheese": { small: 0, medium: 0, large: 0, extraLarge: 0, kingKong: 0 }
}

export const buildYourOwnSauceOptions: string[] = ["Red Sauce","White Sauce","Pesto Sauce","Buffalo Sauce","Barbeque Sauce"]

export const extraOptions: { name: string, price: number }[] = [
  { name: "Ranch Dressing", price: 0.99 },
  { name: "Red Sauce", price: 0.99 },
  { name: "Blue Cheese", price: 0.99 },
  { name: "Extra Meat", price: 2.00 },
  { name: "Extra Chicken", price: 2.00 },
]

// ===== Pricing helpers (centralized) =====
export type ToppingPortion = 'left' | 'right' | 'whole'


export const getCheeseOptionsForItem = (item: any): string[] => {
  return item?.category === 'pizza-slice' ? pizzaSliceCheeseOptions : cheeseOptions
}

export const getCheeseUpcharge = (params: { cheese?: string, size?: string, isSlice?: boolean }): number => {
  const { cheese, size, isSlice } = params
  if (cheese !== 'Vegan Cheese') return 0
  if (isSlice) return 2.00
  const sizeKey = size?.includes('Small') ? 'small'
    : size?.includes('Medium') ? 'medium'
    : size?.includes('Large') ? 'large'
    : 'xlarge'
  // @ts-ignore index type narrowed at runtime
  return cheesePricing['Vegan Cheese']?.[sizeKey] || 0
}

// Normalize UI size label to pricing key used by admin/editor objects
export const getSizeKey = (size?: string): 'small' | 'medium' | 'large' | 'extraLarge' | 'kingKong' => {
  const name = size || ''
  if (name.includes('Small')) return 'small'
  if (name.includes('Medium')) return 'medium'
  if (name.includes('King Kong') || name.includes('24')) return 'kingKong'
  if (name.includes('Extra Large') || name.includes('XL')) return 'extraLarge'
  if (name.includes('Large')) return 'large'
  return 'medium'
}


// Map selected pizza size to topping price tier as requested:
// Small -> small, Medium -> large, Large -> extraLarge, Extra Large -> extraLarge, King Kong -> kingKong
export const getToppingPriceSizeKey = (size?: string): 'small' | 'medium' | 'large' | 'extraLarge' | 'kingKong' => {
  const name = size || ''
  if (name.includes('Small')) return 'small'
  if (name.includes('Medium')) return 'large'
  if (name.includes('King Kong') || name.includes('24')) return 'kingKong'
  if (name.includes('Extra Large') || name.includes('XL')) return 'extraLarge'
  if (name.includes('Large')) return 'extraLarge'
  return 'medium'
}


export const computeExtrasCost = (selectedExtras?: string[], item?: any, size?: string): number => {
  if (!selectedExtras || selectedExtras.length === 0) return 0
  return selectedExtras.reduce((total, name) => {
    // Check if this is an admin-created extra with size-based pricing
    const adminExtra = item?.availableExtras?.find((e: any) => (e.name || e) === name)
    if (adminExtra) {
      // Special handling for pasta pan sizes
      if (isPastaCategory(item) && adminExtra.panPrice && size && (size.includes('Pan') || size.includes('pan'))) {
        return total + adminExtra.panPrice
      }
      // Use regular price for regular size or if no panPrice
      return total + (adminExtra.price || 0)
    } else {
      // Use default pricing logic
      const found = extraOptions.find(e => e.name === name)
      return total + (found?.price || 0)
    }
  }, 0)
}

export const computeToppingsCost = (params: {
  toppings?: string[],
  size?: string,
  isSlice?: boolean,
  toppingApplication?: Record<string, ToppingPortion>,
  item?: any // Add item parameter to access admin-created toppings
}): number => {
  const { toppings, size, isSlice, toppingApplication, item } = params
  if (!toppings || toppings.length === 0) return 0
  return toppings.reduce((total, topping) => {
    let unit = 2.00 // Default price
    // Check if this is an admin-created topping with size-based pricing
    const adminTopping = item?.availableToppings?.find((t: any) => (t.name || t) === topping)
    if (adminTopping && adminTopping.prices) {
      // Use admin-defined size-based pricing
      const sizeKey = isPizzaCategory(item) ? getToppingPriceSizeKey(size) : getSizeKey(size)
      unit = adminTopping.prices[sizeKey] || adminTopping.prices.medium || 2.00
    } else {
      // Use default pricing logic
      unit = 2.00 // Default topping price
    }
    const portion = toppingApplication?.[topping] || 'whole'
    const multiplier = (portion === 'left' || portion === 'right') ? 0.5 : 1
    return total + unit * multiplier
  }, 0)
}

export const computeItemPrice = (item: any, selections: {
  size?: string,
  flavor?: string,
  cheese?: string,
  crust?: string,
  toppings?: string[],
  toppingApplication?: Record<string, ToppingPortion>,
  extras?: string[]
}): number => {
  if (!item) return 0
  const isSlice = item?.category === 'pizza-slice'
  const isPizza = item?.category === 'pizza'
  const isCalzone = item?.category === 'calzone'
  const isPasta = item?.category === 'pasta'
  const isWings = item?.category === 'wings'

  let basePrice = 0
  if (isSlice) {
    const flavor = item?.flavors?.find((f: any) => f.name === selections.flavor)
    basePrice = flavor?.price || item.basePrice || 0
  } else if (isPizza) {
    const size = item?.sizes?.find((s: any) => s.name === selections.size)
    basePrice = size?.price || item.basePrice || 0
  } else if (isPasta) {
    const size = item?.sizes?.find((s: any) => s.name === selections.size)
    basePrice = size?.price || item.basePrice || 0
  } else if (isWings) {
    const size = item?.sizes?.find((s: any) => s.name === selections.size)
    basePrice = size?.price || item.basePrice || 0
  } else {
    basePrice = item.basePrice || 0
  }

  // For calzones, calculate extra toppings at $1.99 each
  let toppingsCost = 0
  if (isCalzone && selections.toppings) {
    selections.toppings.forEach((topping) => {
      // Check if this is an extra topping (has pricing in availableToppings)
      const isExtraTopping = item?.availableToppings?.some((t: any) => (t.name || t) === topping)
      if (isExtraTopping) {
        toppingsCost += 1.99
      }
    })
  } else {
    // For other items, use the regular topping cost calculation
    toppingsCost = computeToppingsCost({
      toppings: selections.toppings,
      size: selections.size,
      isSlice,
      toppingApplication: selections.toppingApplication,
      item: item
    })
  }

  const cheeseUpcharge = getCheeseUpcharge({ cheese: selections.cheese, size: selections.size, isSlice })
  const extrasCost = computeExtrasCost(selections.extras, item, selections.size)

  return basePrice + toppingsCost + cheeseUpcharge + extrasCost
}

// ===== UI helpers (size-driven visibility) =====
export type PizzaSizeUIConfig = {
  showCrust: boolean
  showSauce: boolean
  showCheese: boolean
  showToppings: boolean
  showPreparation: boolean
  allowSpecialCrust: boolean
  // Size-specific options surfaced for UI
  crustOptions?: string[]
  sauceOptions?: string[]
  cheeseOptions?: string[]
  toppingsOptions?: (string | { name: string, prices: Record<string, number> })[]
  extraOptions?: { name: string, price: number }[]
  preparationOptions?: string[]
  // Size-specific pricing for toppings
  toppingPrices?: { regular: number, freshMozzarella: number }
  // Thick crust pricing
  thickCrustPrice?: number
}

export const pizzaSizeUIConfig: Record<string, PizzaSizeUIConfig> = {
  "Small/12 inch": {
    showCrust: true,
    showSauce: false, // Disabled for pizzas
    showCheese: false, // Disabled for pizzas
    showToppings: true,
    showPreparation: true,
    allowSpecialCrust: false,
    crustOptions,
    sauceOptions: buildYourOwnSauceOptions,
    cheeseOptions,
    toppingsOptions: pizzaToppingOptions,
    extraOptions,
    preparationOptions,
    toppingPrices: { regular: toppingPricing["Small/12 inch"], freshMozzarella: 0.99 },
    thickCrustPrice: thickCrustPricing["Small/12 inch"]
  },
  "Medium/14 inch": {
    showCrust: true,
    showSauce: false, // Disabled for pizzas
    showCheese: false, // Disabled for pizzas
    showToppings: true,
    showPreparation: true,
    allowSpecialCrust: false,
    crustOptions,
    sauceOptions: buildYourOwnSauceOptions,
    cheeseOptions,
    toppingsOptions: pizzaToppingOptions,
    extraOptions,
    preparationOptions,
    toppingPrices: { regular: toppingPricing["Medium/14 inch"], freshMozzarella: 1.59 },
    thickCrustPrice: thickCrustPricing["Medium/14 inch"]
  },
  "Large/16 inch": {
    showCrust: true,
    showSauce: false, // Disabled for pizzas
    showCheese: false, // Disabled for pizzas
    showToppings: true,
    showPreparation: true,
    allowSpecialCrust: false,
    crustOptions,
    sauceOptions: buildYourOwnSauceOptions,
    cheeseOptions,
    toppingsOptions: pizzaToppingOptions,
    extraOptions,
    preparationOptions,
    toppingPrices: { regular: toppingPricing["Large/16 inch"], freshMozzarella: 1.99 },
    thickCrustPrice: thickCrustPricing["Large/16 inch"]
  },
  "Extra Large/18 inch": {
    showCrust: true,
    showSauce: false, // Disabled for pizzas
    showCheese: false, // Disabled for pizzas
    showToppings: true,
    showPreparation: true,
    allowSpecialCrust: false,
    crustOptions,
    sauceOptions: buildYourOwnSauceOptions,
    cheeseOptions,
    toppingsOptions: pizzaToppingOptions,
    extraOptions,
    preparationOptions,
    toppingPrices: { regular: toppingPricing["Extra Large/18 inch"], freshMozzarella: 2.99 },
    thickCrustPrice: thickCrustPricing["Extra Large/18 inch"]
  },
  "King Kong/24 inch": {
    showCrust: true,
    showSauce: false, // Disabled for pizzas
    showCheese: false, // Disabled for pizzas
    showToppings: true,
    showPreparation: true,
    allowSpecialCrust: false,
    crustOptions,
    sauceOptions: buildYourOwnSauceOptions,
    cheeseOptions,
    toppingsOptions: pizzaToppingOptions,
    extraOptions,
    preparationOptions,
    toppingPrices: { regular: toppingPricing["King Kong/24 inch"], freshMozzarella: 3.99 },
    thickCrustPrice: thickCrustPricing["King Kong/24 inch"]
  },
}

export const getPizzaSizeUIConfig = (size?: string): PizzaSizeUIConfig => {
  return (size && pizzaSizeUIConfig[size]) || {
    showCrust: false,
    showSauce: false,
    showCheese: false,
    showToppings: false,
    showPreparation: false,
    allowSpecialCrust: false,
    crustOptions: [],
    sauceOptions: [],
    cheeseOptions: [],
    toppingsOptions: [],
    extraOptions: [],
    preparationOptions: [],
    toppingPrices: { regular: 0, freshMozzarella: 0 },
    thickCrustPrice: 0
  }
}

// ===== Shared helpers for UI and logic =====

// Common category predicates for UI code
export const isPizzaCategory = (item?: any): boolean => item?.category === 'pizza' || item?.category === 'pizzas'
export const isPizzaSliceCategory = (item?: any): boolean => item?.category === 'pizza-slice'
export const isCalzoneCategory = (item?: any): boolean => item?.category === 'calzone'
export const isSaladCategory = (item?: any): boolean => item?.category === 'salad' || item?.category === 'salads'
export const isAppetizerCategory = (item?: any): boolean => item?.category === 'appetizer' || item?.category === 'appetizers' || item?.category === 'wings'
export const isGyroCategory = (item?: any): boolean => item?.category === 'gyro' || item?.category === 'gyros'
export const isPastaCategory = (item?: any): boolean => item?.category === 'pasta'
export const isSubCategory = (item?: any): boolean => item?.category === 'sub' || item?.category === 'subs'
export const isSidesCategory = (item?: any): boolean => item?.category === 'slidesItems'
export const isDrinkCategory = (item?: any): boolean => item?.category === 'drink' || item?.category === 'drinks'
export const isDessertCategory = (item?: any): boolean => item?.category === 'dessert' || item?.category === 'desserts'


// ===== Public helpers for main menu cards =====
export const getMenuDisplayPrice = (item: any): string => {
  if (!item) return "$0.00"
  
  // Check if this is a pizza, pasta, or wings item (should show rounded prices)
  const isPizza = isPizzaCategory(item)
  const isPasta = isPastaCategory(item)
  const isWings = item?.category === 'wings'
  const shouldRound = isPizza || isPasta || isWings
  
  // If item has sizes (e.g., pizzas) show a min-max range
  if (Array.isArray(item.sizes) && item.sizes.length > 0) {
    const prices = item.sizes.map((s: any) => {
      if (typeof s.price === 'object' && s.price !== null) {
        return Number(s.price.price ?? s.price.value ?? 0)
      }
      return Number(s.price ?? 0)
    }).filter((p: number) => !Number.isNaN(p))
    if (prices.length === 0) return shouldRound ? "$0" : "$0.00"
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    if (minPrice === maxPrice) {
      return shouldRound ? `$${Math.round(minPrice)}` : `$${minPrice.toFixed(2)}`
    }
    return shouldRound ? `$${Math.round(minPrice)}-$${Math.round(maxPrice)}` : `$${minPrice.toFixed(2)}-$${maxPrice.toFixed(2)}`
  }
  let price = item.basePrice ?? item.price ?? 0
  if (typeof price === 'object' && price !== null) {
    price = price.price ?? price.value ?? 0
  }
  const numPrice = Number(price)
  return shouldRound ? `$${Math.round(numPrice)}` : `$${numPrice.toFixed(2)}`
}

// ===== Dynamic registry for categories (for auto-wiring UI) =====
export type CategoryKey =
  | "pizza"
  | "drinks"
  | "salads"
  | "subs"
  | "pasta"
  | "wings"
  | "desserts"
  | "calzone"
  | "appetizers"
  | "slidesItems"

export type CategorySection = {
  key: CategoryKey
  title: string
  items: any[]
}


export const getDefaultSectionsData = (): CategorySection[] => {
  return [
    { key: "pizza", title: "Pizzas", items: defaultPizzas },
    { key: "appetizers", title: "Appetizers", items: defaultAppetizers },
    { key: "salads", title: "Salads", items: defaultSalads },
    { key: "subs", title: "Sandwiches", items: defaultSubs },
    { key: "calzone", title: "Calzone", items: defaultCalzone },
    { key: "wings", title: "Wings", items: defaultwings },
    { key: "pasta", title: "Pasta", items: defaultPasta },
    { key: "desserts", title: "Desserts", items: defaultDesserts },
    { key: "drinks", title: "Beverages", items: defaultDrinks },
  ]
}

export const allowedCategoryTabs: CategoryKey[] = [
  "pizza","appetizers","salads","subs","calzone","wings","pasta","desserts","drinks","slidesItems"
]

// ===== Category action configuration =====
export type CategoryActionType = "modal" | "direct-add" | "drink-add"

export const getCategoryActionType = (key: CategoryKey): CategoryActionType => {
  switch (key) {
    case "drinks":
      return "drink-add"
    case "slidesItems":
    default:
      return "modal"
  }
}

export const createCategoryAction = (
  key: CategoryKey,
  handlers: {
    onOpenModal: (item: any) => void
    onAddDrink: (item: any) => void
    onAddItem: (item: any) => void
  }
) => {
  const actionType = getCategoryActionType(key)
  const shouldOpenModal = (item: any): boolean => {
    // Always require modal for configurable core categories
    if (isPizzaCategory(item) || isPizzaSliceCategory(item) || isCalzoneCategory(item) || item?.category === 'appetizers') return true
    // If admin/editor toggles indicate customizations
    const toggleWantsModal = [
      'showSize','showFlavor','showSauce','showCrust','showCheese','showToppings','showExtras','showDressing','showPreparation','showSpecialInstructions'
    ].some((k) => item?.[k] === true)
    if (toggleWantsModal) return true
    // If there are available options configured
    const hasOptions = [
      'sizes','flavors','availableSizes','availableFlavors','availableSauces','availableCrusts','availableCheeses','availableToppings','availableExtras','availableDressings','availablePreparations'
    ].some((k) => Array.isArray(item?.[k]) && item?.[k]?.length > 0)
    if (hasOptions) return true
    // For drinks with flavors, always open modal
    if (item?.category === 'drinks' && item?.availableFlavors && item.availableFlavors.length > 0) return true
    return false
  }
  return (item: any) => {
    if (shouldOpenModal(item)) {
      handlers.onOpenModal(item)
      return
    }
    if (actionType === 'drink-add') {
      handlers.onAddDrink(item)
    } else {
      handlers.onAddItem(item)
    }
  }
}


