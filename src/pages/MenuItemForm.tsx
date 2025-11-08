import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Upload, X } from "lucide-react";

interface MenuCategory {
  id: string;
  name: string;
}

export default function MenuItemForm() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [restaurantId, setRestaurantId] = useState<string>("");
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  
  const [itemData, setItemData] = useState({
    name: "",
    description: "",
    price: 0,
    category_id: "",
    image_url: "",
    is_vegetarian: false,
    is_vegan: false,
    is_available: true,
    preparation_time: 15,
    calories: 0
  });

  const { profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { itemId } = useParams();
  const isEditing = !!itemId;

  const allergenOptions = [
    "Gluten", "Dairy", "Eggs", "Fish", "Shellfish", "Tree Nuts", 
    "Peanuts", "Soy", "Sesame", "Mustard", "Celery", "Lupin"
  ];

  useEffect(() => {
    if (!profile || profile.role !== 'restaurant') {
      navigate('/');
      return;
    }
    fetchRestaurantData();
  }, [profile, navigate]);

  useEffect(() => {
    if (isEditing && itemId && restaurantId) {
      fetchMenuItem();
    }
  }, [isEditing, itemId, restaurantId]);

  const fetchRestaurantData = async () => {
    if (!profile) return;

    try {
      // Get restaurant
      const { data: restaurant, error: restaurantError } = await supabase
        .from('restaurants')
        .select('id')
        .eq('owner_id', profile.id)
        .single();

      if (restaurantError) throw restaurantError;
      setRestaurantId(restaurant.id);

      // Get categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('menu_categories')
        .select('id, name')
        .eq('restaurant_id', restaurant.id)
        .order('sort_order');

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData || []);

    } catch (error: any) {
      console.error('Error fetching restaurant data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch restaurant data",
        variant: "destructive"
      });
    }
  };

  const fetchMenuItem = async () => {
    if (!itemId) return;

    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('id', itemId)
        .single();

      if (error) throw error;

      setItemData({
        name: data.name,
        description: data.description || "",
        price: data.price,
        category_id: data.category_id || "",
        image_url: data.image_url || "",
        is_vegetarian: data.is_vegetarian,
        is_vegan: data.is_vegan,
        is_available: data.is_available,
        preparation_time: data.preparation_time,
        calories: data.calories || 0
      });
      setSelectedAllergens(data.allergens || []);

    } catch (error: any) {
      console.error('Error fetching menu item:', error);
      toast({
        title: "Error",
        description: "Failed to fetch menu item",
        variant: "destructive"
      });
    }
  };

  const handleAllergenToggle = (allergen: string) => {
    setSelectedAllergens(prev => 
      prev.includes(allergen) 
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restaurantId) return;

    setLoading(true);

    try {
      const menuItemData = {
        restaurant_id: restaurantId,
        name: itemData.name,
        description: itemData.description || null,
        price: itemData.price,
        category_id: itemData.category_id || null,
        image_url: itemData.image_url || null,
        is_vegetarian: itemData.is_vegetarian,
        is_vegan: itemData.is_vegan,
        is_available: itemData.is_available,
        preparation_time: itemData.preparation_time,
        calories: itemData.calories || null,
        allergens: selectedAllergens
      };

      if (isEditing) {
        const { error } = await supabase
          .from('menu_items')
          .update(menuItemData)
          .eq('id', itemId);

        if (error) throw error;

        toast({
          title: "Menu item updated!",
          description: "Your menu item has been updated successfully."
        });
      } else {
        const { error } = await supabase
          .from('menu_items')
          .insert(menuItemData);

        if (error) throw error;

        toast({
          title: "Menu item added!",
          description: "Your menu item has been added successfully."
        });
      }

      navigate('/restaurant/dashboard');

    } catch (error: any) {
      console.error('Error saving menu item:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to save menu item",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/restaurant/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {isEditing ? 'Edit Menu Item' : 'Add Menu Item'}
            </h1>
            <p className="text-muted-foreground">
              {isEditing ? 'Update your menu item details' : 'Add a new item to your menu'}
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Menu Item Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter item name"
                    value={itemData.name}
                    onChange={(e) => setItemData({...itemData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (৳) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={itemData.price}
                    onChange={(e) => setItemData({...itemData, price: parseFloat(e.target.value) || 0})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your menu item..."
                  value={itemData.description}
                  onChange={(e) => setItemData({...itemData, description: e.target.value})}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={itemData.category_id} 
                    onValueChange={(value) => setItemData({...itemData, category_id: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prep_time">Preparation Time (minutes)</Label>
                  <Input
                    id="prep_time"
                    type="number"
                    min="1"
                    placeholder="15"
                    value={itemData.preparation_time}
                    onChange={(e) => setItemData({...itemData, preparation_time: parseInt(e.target.value) || 15})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input
                  id="image_url"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={itemData.image_url}
                  onChange={(e) => setItemData({...itemData, image_url: e.target.value})}
                />
                {itemData.image_url && (
                  <div className="mt-2">
                    <img 
                      src={itemData.image_url} 
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-md"
                      onError={() => setItemData({...itemData, image_url: ""})}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="calories">Calories (optional)</Label>
                <Input
                  id="calories"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={itemData.calories}
                  onChange={(e) => setItemData({...itemData, calories: parseInt(e.target.value) || 0})}
                />
              </div>

              {/* Dietary Options */}
              <div className="space-y-4">
                <Label>Dietary Options</Label>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vegetarian"
                      checked={itemData.is_vegetarian}
                      onCheckedChange={(checked) => 
                        setItemData({...itemData, is_vegetarian: checked as boolean})
                      }
                    />
                    <Label htmlFor="vegetarian">Vegetarian</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vegan"
                      checked={itemData.is_vegan}
                      onCheckedChange={(checked) => 
                        setItemData({...itemData, is_vegan: checked as boolean})
                      }
                    />
                    <Label htmlFor="vegan">Vegan</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="available"
                      checked={itemData.is_available}
                      onCheckedChange={(checked) => 
                        setItemData({...itemData, is_available: checked as boolean})
                      }
                    />
                    <Label htmlFor="available">Available</Label>
                  </div>
                </div>
              </div>

              {/* Allergens */}
              <div className="space-y-4">
                <Label>Allergens</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {allergenOptions.map((allergen) => (
                    <div key={allergen} className="flex items-center space-x-2">
                      <Checkbox
                        id={allergen}
                        checked={selectedAllergens.includes(allergen)}
                        onCheckedChange={() => handleAllergenToggle(allergen)}
                      />
                      <Label htmlFor={allergen} className="text-sm">{allergen}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                variant="primary"
                disabled={loading}
              >
                {loading ? 
                  (isEditing ? "Updating Item..." : "Adding Item...") : 
                  (isEditing ? "Update Menu Item" : "Add Menu Item")
                }
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}