import { useState } from "react";
import { MenuItemCard } from "./MenuItemCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  sort_order: number;
}

interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category_id?: string;
  image_url?: string;
  is_available: boolean;
  is_vegetarian: boolean;
  is_vegan: boolean;
  allergens: string[];
  preparation_time: number;
  calories?: number;
}

interface MenuSectionProps {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  restaurantId: string;
  restaurantName: string;
}

export function MenuSection({ categories, menuItems, restaurantId, restaurantName }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.id || "all");

  // Group menu items by category
  const itemsByCategory = menuItems.reduce((acc, item) => {
    const categoryId = item.category_id || "uncategorized";
    if (!acc[categoryId]) {
      acc[categoryId] = [];
    }
    acc[categoryId].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  // If no categories exist, show all items
  if (categories.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Menu</h2>
        <div className="grid grid-cols-1 gap-4">
          {menuItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              restaurantId={restaurantId}
              restaurantName={restaurantName}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Menu</h2>
      
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${Math.min(categories.length + 1, 6)}, 1fr)` }}>
          <TabsTrigger value="all">All Items</TabsTrigger>
          {categories.slice(0, 5).map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="all" className="space-y-6">
          {categories.map((category) => {
            const categoryItems = itemsByCategory[category.id] || [];
            if (categoryItems.length === 0) return null;
            
            return (
              <div key={category.id} className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{category.name}</h3>
                  {category.description && (
                    <p className="text-muted-foreground">{category.description}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {categoryItems.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      restaurantId={restaurantId}
                      restaurantName={restaurantName}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          
          {/* Uncategorized items */}
          {itemsByCategory.uncategorized && itemsByCategory.uncategorized.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Other Items</h3>
              <div className="grid grid-cols-1 gap-4">
                {itemsByCategory.uncategorized.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    restaurantId={restaurantId}
                    restaurantName={restaurantName}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>
        
        {categories.map((category) => {
          const categoryItems = itemsByCategory[category.id] || [];
          
          return (
            <TabsContent key={category.id} value={category.id} className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">{category.name}</h3>
                {category.description && (
                  <p className="text-muted-foreground">{category.description}</p>
                )}
              </div>
              
              {categoryItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {categoryItems.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      restaurantId={restaurantId}
                      restaurantName={restaurantName}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No items available in this category.</p>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}