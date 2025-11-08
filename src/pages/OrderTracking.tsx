import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Package, 
  Truck, 
  ShoppingBag,
  ArrowLeft
} from "lucide-react";

interface Order {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  total_amount: number;
  delivery_address: string;
  delivery_phone: string;
  created_at: string;
  estimated_delivery_time?: string;
  restaurants: {
    name: string;
    logo_url?: string;
    phone: string;
  };
  order_items: Array<{
    quantity: number;
    unit_price: number;
    total_price: number;
    menu_items: {
      name: string;
      description?: string;
    };
  }>;
}

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: ShoppingBag },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'preparing', label: 'Preparing', icon: Package },
  { key: 'ready', label: 'Ready', icon: Clock },
  { key: 'delivered', label: 'Delivered', icon: Truck }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'secondary';
    case 'confirmed': return 'default';
    case 'preparing': return 'default';
    case 'ready': return 'default';
    case 'delivered': return 'secondary';
    case 'cancelled': return 'destructive';
    default: return 'secondary';
  }
};

export default function OrderTracking() {
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && profile) {
      fetchActiveOrders();
    }
  }, [user, profile]);

  // Real-time updates
  useEffect(() => {
    if (!user || !profile) return;

    const channel = supabase
      .channel('order-tracking')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `customer_id=eq.${profile.id}`
        },
        (payload) => {
          console.log('Order updated:', payload);
          fetchActiveOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, profile]);

  const fetchActiveOrders = async () => {
    if (!profile) return;

    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          restaurants (
            name,
            logo_url,
            phone
          ),
          order_items (
            quantity,
            unit_price,
            total_price,
            menu_items (
              name,
              description
            )
          )
        `)
        .eq('customer_id', profile.id)
        .in('status', ['pending', 'confirmed', 'preparing', 'ready'])
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Error",
          description: "Failed to load orders",
          variant: "destructive"
        });
        return;
      }

      setActiveOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getStepStatus = (stepKey: string, orderStatus: string) => {
    const stepIndex = statusSteps.findIndex(step => step.key === stepKey);
    const currentIndex = statusSteps.findIndex(step => step.key === orderStatus);
    
    if (stepIndex <= currentIndex) return 'completed';
    if (stepIndex === currentIndex + 1) return 'current';
    return 'pending';
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Sign in required</h1>
          <p className="text-muted-foreground mb-6">Please sign in to track your orders</p>
          <Button onClick={() => navigate("/auth")} variant="default">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Order Tracking</h1>
            <p className="text-muted-foreground">Track your active orders in real-time</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-48 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : activeOrders.length > 0 ? (
          <div className="space-y-6">
            {activeOrders.map((order) => (
              <Card key={order.id} className="border-border/50 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      {order.restaurants.logo_url && (
                        <img
                          src={order.restaurants.logo_url}
                          alt={order.restaurants.name}
                          className="w-16 h-16 object-cover rounded-lg border border-border"
                        />
                      )}
                      <div>
                        <CardTitle className="text-xl">{order.restaurants.name}</CardTitle>
                        <p className="text-muted-foreground">Order #{order.order_number}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={getStatusColor(order.status)} className="mb-2">
                        {statusSteps.find(s => s.key === order.status)?.label || order.status}
                      </Badge>
                      <p className="font-bold text-lg">৳{order.total_amount.toFixed(2)}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Order Progress */}
                  <div className="space-y-4">
                    <h3 className="font-semibold">Order Progress</h3>
                    <div className="flex items-center justify-between">
                      {statusSteps.map((step, index) => {
                        const status = getStepStatus(step.key, order.status);
                        const Icon = step.icon;
                        
                        return (
                          <div key={step.key} className="flex flex-col items-center space-y-2">
                            <div className={`
                              rounded-full p-3 border-2 
                              ${status === 'completed' ? 'bg-primary border-primary text-primary-foreground' : 
                                status === 'current' ? 'bg-background border-primary text-primary' : 
                                'bg-muted border-muted-foreground/20 text-muted-foreground'}
                            `}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className={`text-xs text-center ${
                              status === 'completed' ? 'text-primary font-medium' :
                              status === 'current' ? 'text-foreground font-medium' :
                              'text-muted-foreground'
                            }`}>
                              {step.label}
                            </span>
                            {index < statusSteps.length - 1 && (
                              <div className={`h-0.5 w-8 ${
                                status === 'completed' ? 'bg-primary' : 'bg-muted'
                              }`} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-3">
                    <h3 className="font-semibold">Order Items</h3>
                    {order.order_items?.map((item, index) => (
                      <div key={index} className="flex justify-between items-start p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.quantity}x {item.menu_items?.name}</p>
                          {item.menu_items?.description && (
                            <p className="text-sm text-muted-foreground">{item.menu_items.description}</p>
                          )}
                        </div>
                        <span className="font-medium">৳{item.total_price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Delivery Address</p>
                        <p className="text-sm text-muted-foreground">{order.delivery_address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Contact</p>
                        <p className="text-sm text-muted-foreground">{order.delivery_phone}</p>
                        <p className="text-sm text-muted-foreground">Restaurant: {order.restaurants.phone}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Clock className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium text-foreground mb-2">No active orders</h3>
            <p className="text-muted-foreground mb-6">You don't have any orders being prepared right now</p>
            <Button onClick={() => navigate("/restaurants")} variant="default">
              Browse Restaurants
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}