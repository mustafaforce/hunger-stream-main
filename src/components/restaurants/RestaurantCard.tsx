import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Truck } from "lucide-react";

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

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <Card className="group hover:shadow-elegant transition-all duration-300 border-border/50 bg-background/80 backdrop-blur-sm overflow-hidden">
        <div className="aspect-video bg-muted relative overflow-hidden">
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
          
          {/* Delivery fee badge */}
          {restaurant.delivery_fee === 0 ? (
            <Badge className="absolute top-2 right-2 bg-success text-success-foreground">
              Free Delivery
            </Badge>
          ) : (
            <Badge variant="secondary" className="absolute top-2 right-2">
              ৳{restaurant.delivery_fee} delivery
            </Badge>
          )}
        </div>
        
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {restaurant.logo_url && (
              <img
                src={restaurant.logo_url}
                alt={`${restaurant.name} logo`}
                className="w-12 h-12 rounded-lg object-cover border border-border"
              />
            )}
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                {restaurant.name}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {restaurant.description}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{restaurant.rating.toFixed(1)}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{restaurant.delivery_time_min}-{restaurant.delivery_time_max} min</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Truck className="h-4 w-4" />
                  <span>Min ৳{restaurant.minimum_order}</span>
                </div>
              </div>
              
              <Badge variant="outline" className="mt-2">
                {restaurant.cuisine_type}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}