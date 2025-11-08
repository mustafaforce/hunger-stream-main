import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/layout/Navbar";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import { RestaurantFilters } from "@/components/restaurants/RestaurantFilters";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

export default function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [cuisineFilter, setCuisineFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("rating");
  const { toast } = useToast();

  useEffect(() => {
    fetchRestaurants();
  }, [searchQuery, cuisineFilter, sortBy]);

  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('restaurants')
        .select('*')
        .eq('is_approved', true)
        .eq('is_active', true);

      // Apply search filter
      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,cuisine_type.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      // Apply cuisine filter
      if (cuisineFilter && cuisineFilter !== "all") {
        query = query.eq('cuisine_type', cuisineFilter);
      }

      // Apply sorting
      switch (sortBy) {
        case 'rating':
          query = query.order('rating', { ascending: false });
          break;
        case 'delivery_time':
          query = query.order('delivery_time_min', { ascending: true });
          break;
        case 'delivery_fee':
          query = query.order('delivery_fee', { ascending: true });
          break;
        default:
          query = query.order('name', { ascending: true });
      }

      const { data, error } = await query;

      if (error) {
        toast({
          title: "Error",
          description: "Failed to load restaurants",
          variant: "destructive"
        });
        return;
      }

      setRestaurants(data || []);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(searchQuery ? { search: searchQuery } : {});
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Restaurants</h1>
          <p className="text-muted-foreground">Discover amazing food from restaurants near you</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search restaurants, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" variant="primary">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </form>

          <RestaurantFilters
            cuisineFilter={cuisineFilter}
            setCuisineFilter={setCuisineFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        {/* Location Banner */}
        <div className="bg-muted/50 rounded-lg p-4 mb-8 flex items-center gap-3">
          <MapPin className="h-5 w-5 text-primary" />
          <div>
            <p className="font-medium">Delivering to your location</p>
            <p className="text-sm text-muted-foreground">Change your address to see restaurants in your area</p>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : restaurants.length > 0 ? (
          <>
            <p className="text-muted-foreground mb-6">
              Found {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-foreground mb-2">No restaurants found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
    </div>
  );
}