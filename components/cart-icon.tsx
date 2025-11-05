"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-context"
import Link from "next/link"

export function CartIcon() {
  const { totalItems } = useCart()

  return (
    <Link href="/cart">
      <Button variant="outline" size="icon" className="relative h-10 w-10">
        <ShoppingCart className="h-[1.2rem] w-[1.2rem]" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
        <span className="sr-only">Shopping cart</span>
      </Button>
    </Link>
  )
}

