import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Plus, Minus, Trash2 } from "lucide-react";

interface CartItemType {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  quantity: number;
  restaurant_id: string;
  restaurant_name: string;
  image_url?: string;
  special_instructions?: string;
}

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <Card className="border-border/50 bg-background/80 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {item.image_url && (
            <img
              src={item.image_url}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
            />
          )}
          
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{item.name}</h3>
            <p className="text-sm text-muted-foreground">৳{item.price.toFixed(2)} each</p>
            
            {item.special_instructions && (
              <p className="text-xs text-muted-foreground mt-1">
                <strong>Note:</strong> {item.special_instructions}
              </p>
            )}
            
            <div className="flex items-center gap-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                <Minus className="h-4 w-4" />
              </Button>
              
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeItem(item.id)}
                className="ml-2 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-bold text-lg">৳{(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}