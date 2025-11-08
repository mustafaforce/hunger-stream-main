import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, MapPin, Store, Plus, DollarSign } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-banner.jpg";

interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine_type: string;
  rating: number;
  delivery_time_min: number;
  delivery_time_max: number;
  delivery_fee: number;
  minimum_order: number;
  logo_url?: string;
  banner_url?: string;
}

const Index = () => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [featuredRestaurants, setFeaturedRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedRestaurants();
  }, []);

  const fetchFeaturedRestaurants = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .eq('is_approved', true)
        .eq('is_active', true)
        .order('rating', { ascending: false })
        .limit(3);

      if (error) {
        console.error('Error fetching featured restaurants:', error);
        toast({
          title: "Error",
          description: "Failed to load featured restaurants",
          variant: "destructive"
        });
        return;
      }

      setFeaturedRestaurants(data || []);
    } catch (error) {
      console.error('Error fetching featured restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  // Restaurant Owner View
  if (profile?.role === 'restaurant') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        
        {/* Restaurant Owner Hero Section */}
        <section className="relative h-96 bg-gradient-hero overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl font-bold mb-4">
                Welcome back,
                <br />
                Restaurant Owner
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Manage your restaurant, menu, and orders all in one place
              </p>
              <div className="flex gap-4">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/restaurant/dashboard">Go to Dashboard</Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                  <Link to="/restaurant/setup">Setup Restaurant</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Restaurant Owner Quick Actions */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Quick Actions</h2>
              <p className="text-muted-foreground text-lg">Manage your restaurant efficiently</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="group cursor-pointer hover:shadow-restaurant transition-all duration-300 bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <Store className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-2">Restaurant Dashboard</h3>
                  <p className="text-muted-foreground mb-4">View orders, analytics, and manage your restaurant</p>
                  <Button variant="primary" className="w-full" asChild>
                    <Link to="/restaurant/dashboard">Open Dashboard</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group cursor-pointer hover:shadow-restaurant transition-all duration-300 bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <Plus className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-2">Add Menu Items</h3>
                  <p className="text-muted-foreground mb-4">Create and manage your restaurant menu</p>
                  <Button variant="primary" className="w-full" asChild>
                    <Link to="/restaurant/menu/item/new">Add Items</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="group cursor-pointer hover:shadow-restaurant transition-all duration-300 bg-gradient-card border-0">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-2">View Orders</h3>
                  <p className="text-muted-foreground mb-4">Track and manage incoming orders</p>
                  <Button variant="primary" className="w-full" asChild>
                    <Link to="/orders">View Orders</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Customer View (default)
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-hero overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-4">
              Delicious food,
              <br />
              delivered fast
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Order from your favorite restaurants and get fresh food delivered to your door
            </p>
            <div className="flex gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/restaurants">Order Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Restaurants</h2>
            <p className="text-muted-foreground text-lg">Discover amazing restaurants near you</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <Card key={i} className="group cursor-pointer hover:shadow-restaurant transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-muted animate-pulse rounded-t-lg" />
                    <div className="p-6">
                      <div className="h-6 bg-muted animate-pulse rounded mb-2" />
                      <div className="h-4 bg-muted animate-pulse rounded mb-4" />
                      <div className="h-10 bg-muted animate-pulse rounded" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : featuredRestaurants.length > 0 ? (
              featuredRestaurants.map((restaurant) => (
                <Card key={restaurant.id} className="group cursor-pointer hover:shadow-restaurant transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      {restaurant.banner_url ? (
                        <img 
                          src={restaurant.banner_url} 
                          alt={restaurant.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-primary flex items-center justify-center">
                          <span className="text-primary-foreground font-medium">{restaurant.name}</span>
                        </div>
                      )}
                      <Badge className="absolute top-3 left-3 bg-primary">
                        {restaurant.cuisine_type}
                      </Badge>
                      {restaurant.delivery_fee === 0 && (
                        <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                          Free Delivery
                        </Badge>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{restaurant.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{restaurant.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{restaurant.rating.toFixed(1)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{restaurant.delivery_time_min}-{restaurant.delivery_time_max} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>৳{restaurant.delivery_fee > 0 ? restaurant.delivery_fee : 'Free'} delivery</span>
                        </div>
                      </div>
                      <Button variant="primary" className="w-full" asChild>
                        <Link to={`/restaurant/${restaurant.id}`}>View Menu</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <h3 className="text-lg font-medium text-foreground mb-2">No restaurants found</h3>
                <p className="text-muted-foreground">Check back later for featured restaurants</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start ordering?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of happy customers who trust FoodStream for their food delivery
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="primary" size="lg" asChild>
              <Link to="/auth">Sign Up Now</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/restaurants">Browse Restaurants</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;