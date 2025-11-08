import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/layout/Navbar";
import { OrderCard } from "@/components/orders/OrderCard";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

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

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Set up real-time order updates for customer
  useEffect(() => {
    if (!user || !profile) return;

    const channel = supabase
      .channel('customer-orders')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `customer_id=eq.${profile.id}`
        },
        (payload) => {
          console.log('Order status updated:', payload);
          
          // Show notification based on status change
          const newOrder = payload.new;
          let description = '';
          
          switch (newOrder.status) {
            case 'confirmed':
              description = `Order #${newOrder.order_number} has been confirmed by the restaurant`;
              break;
            case 'preparing':
              description = `Order #${newOrder.order_number} is being prepared`;
              break;
            case 'ready':
              description = `Order #${newOrder.order_number} is ready for delivery`;
              break;
            case 'delivered':
              description = `Order #${newOrder.order_number} has been delivered`;
              break;
            case 'cancelled':
              description = `Order #${newOrder.order_number} has been cancelled`;
              break;
          }

          if (description) {
            toast({
              title: "Order Update",
              description,
            });
          }
          
          // Refresh orders
          fetchOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, profile, toast]);

  useEffect(() => {
    if (user && profile) {
      fetchOrders();
    }
  }, [user, profile]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('orders')
        .select(`
          id,
          order_number,
          status,
          payment_status,
          total_amount,
          delivery_address,
          created_at,
          estimated_delivery_time,
          restaurants (
            name,
            logo_url
          )
        `)
        .eq('customer_id', profile?.id)
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Error",
          description: "Failed to load orders",
          variant: "destructive"
        });
        return;
      }

      setOrders(data || []);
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

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Sign in required</h1>
          <p className="text-muted-foreground mb-6">Please sign in to view your orders</p>
          <Button onClick={() => navigate("/auth")} variant="primary">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Orders</h1>
          <p className="text-muted-foreground">Track your order history and current deliveries</p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-foreground mb-2">No orders yet</h3>
            <p className="text-muted-foreground mb-6">Start by browsing restaurants and placing your first order</p>
            <Button onClick={() => navigate("/restaurants")} variant="primary">
              Browse Restaurants
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}