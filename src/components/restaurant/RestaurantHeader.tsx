import { Badge } from "@/components/ui/badge";
import { Star, Clock, Truck, MapPin, Phone } from "lucide-react";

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
  phone: string;
  address: string;
}

interface RestaurantHeaderProps {
  restaurant: Restaurant;
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  return (
    <div className="space-y-6">
      {/* Banner Image */}
      <div className="aspect-[3/1] bg-muted relative overflow-hidden rounded-lg">
        {restaurant.banner_url ? (
          <img
            src={restaurant.banner_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-primary flex items-center justify-center">
            <span className="text-2xl text-primary-foreground font-bold">{restaurant.name}</span>
          </div>
        )}
        
        {/* Delivery fee badge */}
        {restaurant.delivery_fee === 0 ? (
          <Badge className="absolute top-4 right-4 bg-success text-success-foreground text-sm">
            Free Delivery
          </Badge>
        ) : (
          <Badge variant="secondary" className="absolute top-4 right-4 text-sm">
            ৳{restaurant.delivery_fee} delivery
          </Badge>
        )}
      </div>

      {/* Restaurant Info */}
      <div className="flex items-start gap-6">
        {restaurant.logo_url && (
          <img
            src={restaurant.logo_url}
            alt={`${restaurant.name} logo`}
            className="w-20 h-20 rounded-lg object-cover border border-border flex-shrink-0"
          />
        )}
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{restaurant.name}</h1>
              <p className="text-muted-foreground mb-3">{restaurant.description}</p>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{restaurant.delivery_time_min}-{restaurant.delivery_time_max} min</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Truck className="h-4 w-4" />
                  <span>Min order ৳{restaurant.minimum_order}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{restaurant.address}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  <span>{restaurant.phone}</span>
                </div>
              </div>
            </div>
            
            <Badge variant="outline" className="text-sm">
              {restaurant.cuisine_type}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}