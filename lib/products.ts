export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  inStock: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Feature-packed smartwatch with fitness tracking and heart rate monitor",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: "3",
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand for better posture and workspace",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    category: "Accessories",
    inStock: true,
  },
  {
    id: "4",
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with Cherry MX switches",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: "5",
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with precision tracking and long battery life",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    category: "Accessories",
    inStock: true,
  },
  {
    id: "6",
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    category: "Accessories",
    inStock: false,
  },
  {
    id: "7",
    name: "Webcam HD",
    description: "1080p HD webcam with auto-focus and built-in microphone",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: "8",
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness and color temperature",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed6f5e40e1?w=500&h=500&fit=crop",
    category: "Accessories",
    inStock: true,
  },
]

