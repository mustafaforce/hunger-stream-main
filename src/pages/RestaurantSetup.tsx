import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Store, ArrowLeft } from "lucide-react";

export default function RestaurantSetup() {
  const [loading, setLoading] = useState(false);
  const [restaurantData, setRestaurantData] = useState({
    name: "",
    description: "",
    address: "",
    phone: "",
    cuisine_type: "",
    delivery_fee: 0,
    minimum_order: 0,
    delivery_time_min: 30,
    delivery_time_max: 45
  });

  const { profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const cuisineTypes = [
    "Italian", "Chinese", "Indian", "Mexican", "American", "Japanese", 
    "Thai", "Mediterranean", "French", "Korean", "Vietnamese", "Other"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setLoading(true);

    try {
      const { error } = await supabase
        .from('restaurants')
        .insert({
          owner_id: profile.id,
          name: restaurantData.name,
          description: restaurantData.description,
          address: restaurantData.address,
          phone: restaurantData.phone,
          cuisine_type: restaurantData.cuisine_type,
          delivery_fee: restaurantData.delivery_fee,
          minimum_order: restaurantData.minimum_order,
          delivery_time_min: restaurantData.delivery_time_min,
          delivery_time_max: restaurantData.delivery_time_max,
          is_approved: false,
          is_active: true
        });

      if (error) throw error;

      toast({
        title: "Restaurant created successfully!",
        description: "Your restaurant is pending approval. You can start adding menu items."
      });

      navigate('/restaurant/dashboard');

    } catch (error: any) {
      console.error('Error creating restaurant:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to create restaurant",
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
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Set Up Your Restaurant</h1>
            <p className="text-muted-foreground">Get your restaurant ready to accept orders</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              Restaurant Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Restaurant Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter restaurant name"
                    value={restaurantData.name}
                    onChange={(e) => setRestaurantData({...restaurantData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cuisine">Cuisine Type *</Label>
                  <Select 
                    value={restaurantData.cuisine_type} 
                    onValueChange={(value) => setRestaurantData({...restaurantData, cuisine_type: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select cuisine type" />
                    </SelectTrigger>
                    <SelectContent>
                      {cuisineTypes.map((cuisine) => (
                        <SelectItem key={cuisine} value={cuisine}>
                          {cuisine}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your restaurant..."
                  value={restaurantData.description}
                  onChange={(e) => setRestaurantData({...restaurantData, description: e.target.value})}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  placeholder="Enter full restaurant address"
                  value={restaurantData.address}
                  onChange={(e) => setRestaurantData({...restaurantData, address: e.target.value})}
                  required
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Restaurant contact number"
                  value={restaurantData.phone}
                  onChange={(e) => setRestaurantData({...restaurantData, phone: e.target.value})}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="delivery_fee">Delivery Fee ($)</Label>
                  <Input
                    id="delivery_fee"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={restaurantData.delivery_fee}
                    onChange={(e) => setRestaurantData({...restaurantData, delivery_fee: parseFloat(e.target.value) || 0})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minimum_order">Minimum Order ($)</Label>
                  <Input
                    id="minimum_order"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={restaurantData.minimum_order}
                    onChange={(e) => setRestaurantData({...restaurantData, minimum_order: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="delivery_time_min">Min Delivery Time (minutes)</Label>
                  <Input
                    id="delivery_time_min"
                    type="number"
                    min="1"
                    placeholder="30"
                    value={restaurantData.delivery_time_min}
                    onChange={(e) => setRestaurantData({...restaurantData, delivery_time_min: parseInt(e.target.value) || 30})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delivery_time_max">Max Delivery Time (minutes)</Label>
                  <Input
                    id="delivery_time_max"
                    type="number"
                    min="1"
                    placeholder="45"
                    value={restaurantData.delivery_time_max}
                    onChange={(e) => setRestaurantData({...restaurantData, delivery_time_max: parseInt(e.target.value) || 45})}
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">What happens next?</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Your restaurant will be submitted for approval</li>
                  <li>• You can start adding menu items and categories</li>
                  <li>• Once approved, customers can place orders</li>
                  <li>• You'll receive notifications for new orders</li>
                </ul>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                variant="primary"
                disabled={loading}
              >
                {loading ? "Creating Restaurant..." : "Create Restaurant"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}