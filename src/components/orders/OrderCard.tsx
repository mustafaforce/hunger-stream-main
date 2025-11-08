import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Receipt } from "lucide-react";

interface Order {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  total_amount: number;
  delivery_address: string;
  created_at: string;
  estimated_delivery_time?: string;
  restaurants: {
    name: string;
    logo_url?: string;
  };
}

interface OrderCardProps {
  order: Order;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'default';
    case 'confirmed':
      return 'secondary';
    case 'preparing':
      return 'default';
    case 'ready':
      return 'default';
    case 'delivered':
      return 'secondary';
    case 'cancelled':
      return 'destructive';
    default:
      return 'default';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'pending':
      return 'Order Placed';
    case 'confirmed':
      return 'Confirmed';
    case 'preparing':
      return 'Preparing';
    case 'ready':
      return 'Ready for Pickup';
    case 'delivered':
      return 'Delivered';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
};

export function OrderCard({ order }: OrderCardProps) {
  const orderDate = new Date(order.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <Card className="border-border/50 bg-background/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            {order.restaurants.logo_url && (
              <img
                src={order.restaurants.logo_url}
                alt={order.restaurants.name}
                className="w-12 h-12 object-cover rounded-lg border border-border"
              />
            )}
            <div>
              <h3 className="font-semibold text-foreground">{order.restaurants.name}</h3>
              <p className="text-sm text-muted-foreground">Order #{order.order_number}</p>
              <p className="text-sm text-muted-foreground">{orderDate}</p>
            </div>
          </div>
          
          <div className="text-right">
            <Badge variant={getStatusColor(order.status)} className="mb-2">
              {getStatusText(order.status)}
            </Badge>
            <p className="font-bold text-lg">৳{order.total_amount.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Delivery Address</p>
              <p className="text-sm text-muted-foreground">{order.delivery_address}</p>
            </div>
          </div>
          
          {order.estimated_delivery_time && (
            <div className="flex items-start gap-2">
              <Clock className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Estimated Delivery</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.estimated_delivery_time).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Receipt className="h-4 w-4" />
            <span>Payment: {order.payment_status}</span>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              View Details
            </Button>
            {order.status === 'delivered' && (
              <Button variant="outline" size="sm">
                Reorder
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}