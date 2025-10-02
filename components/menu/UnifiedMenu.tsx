"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ImageWithFallback } from "@/components/ui/image-with-fallback"
import { getMenuDisplayPrice, CategorySection } from "@/lib/products-data"

type UnifiedMenuProps = {
  activeTab: string
  searchTerm: string
  sections: Array<{
    key: CategorySection["key"]
    title: string
    items: any[]
    action: (item: any, e?: React.MouseEvent) => void
  }>
}

export default function UnifiedMenu(props: UnifiedMenuProps) {
  const {
    activeTab,
    searchTerm,
    sections,
  } = props

  const resolvedSections = sections

  const renderGrid = (items: any[], action: (item: any, e?: React.MouseEvent) => void) => (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 max-w-7xl mx-auto px-2 md:px-4">
      {items?.map((item) => (
        <Card
          key={item.id}
          className="menu-card overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-[420px] md:h-[450px] cursor-pointer"
          onClick={() => action(item)}
        >
          <CardHeader className="p-0 flex-shrink-0">
            <div className="relative">
              <ImageWithFallback
                src={item.image || "/images/placeholders/default-food.jpeg"}
                alt={String(item?.name ?? "")}
                width={300}
                height={300}
                className="menu-item-image w-full h-48 md:h-56 object-cover"
              />
              {String(item?.label) && (
                <Badge className="absolute top-2 right-2 text-xs bg-blue-500">
                  {String(item?.label)}
                </Badge>
              )}
            </div>
          </CardHeader>

          <div className="flex flex-col flex-1">
            <CardContent className="p-3 md:p-4 flex-1 flex flex-col">
              <div className="mb-2">
                <CardTitle className="text-sm md:text-lg leading-tight">{String(item?.name ?? "")}</CardTitle>
              </div>
              <div className="flex-1">
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{String(item?.description ?? "")}</p>
              </div>
            </CardContent>

            <CardFooter className="p-3 md:p-4 pt-0 flex items-center justify-between border-t border-gray-100 mt-auto">
              <div className="flex items-center justify-between w-full mt-2 sm:mt-0">
                <span className="text-sm md:text-lg font-bold text-black">{String(item?.priceText ?? getMenuDisplayPrice(item))}</span>
                <Button
                  size="sm"
                  onClick={(e) => { e.stopPropagation(); action(item, e); }}
                  className="flex-shrink-0 bg-black hover:bg-gray-800 text-white px-2 md:px-4 py-1.5 md:py-2 h-7 md:h-9 text-xs font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <span className="text-xs font-bold mr-1 text-white">+</span>
                  <span className="font-bold text-white">Add</span>
                </Button>
              </div>
            </CardFooter>
          </div>
        </Card>
      ))}
    </div>
  )

  if (!searchTerm) {
    const current = resolvedSections.find(s => s.key === activeTab)
    if (!current) return null
    return (
      <>
        {renderGrid(current.items as any[], current.action as any)}
      </>
    )
  }

  return (
    <div className="space-y-6 sm:space-y-8 max-w-full mx-auto">
      {resolvedSections.map(section => {
        const hasItems = (section.items || []).length > 0
        if (!hasItems) return null
        return (
          <div key={section.key}>
            <h4 className="text-xl font-semibold mb-4 text-gray-700">{section.title}</h4>
            {renderGrid(section.items as any[], section.action as any)}
          </div>
        )
      })}
      {resolvedSections.every(s => (s.items || []).length === 0) && (
        <div className="text-center py-12">
          <h4 className="text-xl font-semibold text-gray-600 mb-2">No items found</h4>
          <p className="text-gray-500">Try searching with different keywords</p>
        </div>
      )}
    </div>
  )
}


