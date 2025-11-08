import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Plus, Minus, Clock, Flame, Leaf } from "lucide-react";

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

interface MenuItemCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}

export function MenuItemCard({ item, restaurantId, restaurantName }: MenuItemCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const { addItem } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add items to your cart",
        variant: "destructive"
      });
      return;
    }

    addItem({
      menu_item_id: item.id,
      name: item.name,
      price: item.price,
      quantity,
      restaurant_id: restaurantId,
      restaurant_name: restaurantName,
      image_url: item.image_url,
      special_instructions: specialInstructions || undefined
    });

    setIsDialogOpen(false);
    setQuantity(1);
    setSpecialInstructions("");
  };

  return (
    <Card className="border-border/50 bg-background/80 backdrop-blur-sm overflow-hidden">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-foreground">{item.name}</h3>
              <span className="font-bold text-primary">৳{item.price.toFixed(2)}</span>
            </div>
            
            {item.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {item.description}
              </p>
            )}
            
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {item.is_vegan && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  <Leaf className="h-3 w-3 mr-1" />
                  Vegan
                </Badge>
              )}
              {item.is_vegetarian && !item.is_vegan && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  <Leaf className="h-3 w-3 mr-1" />
                  Vegetarian
                </Badge>
              )}
              
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{item.preparation_time} min</span>
              </div>
              
              {item.calories && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Flame className="h-3 w-3" />
                  <span>{item.calories} cal</span>
                </div>
              )}
            </div>
            
            {item.allergens.length > 0 && (
              <p className="text-xs text-muted-foreground mb-3">
                <strong>Contains:</strong> {item.allergens.join(", ")}
              </p>
            )}
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="primary" 
                  size="sm"
                  disabled={!item.is_available}
                >
                  {item.is_available ? "Add to Cart" : "Unavailable"}
                </Button>
              </DialogTrigger>
              
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>{item.name}</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  {item.description && (
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <Label>Quantity</Label>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                    <Textarea
                      id="instructions"
                      placeholder="Any special requests for this item..."
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="font-semibold">Total: ৳{(item.price * quantity).toFixed(2)}</span>
                    <Button onClick={handleAddToCart} variant="primary">
                      Add {quantity} to Cart
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          {item.image_url && (
            <img
              src={item.image_url}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}