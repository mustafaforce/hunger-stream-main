import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export function useOrderNotifications() {
  const [hasNewUpdates, setHasNewUpdates] = useState(false);
  const [activeOrders, setActiveOrders] = useState<any[]>([]);
  const { user, profile } = useAuth();

  useEffect(() => {
    if (!user || !profile || profile.role !== 'customer') return;

    // Fetch active orders
    const fetchActiveOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_id', profile.id)
        .in('status', ['pending', 'confirmed', 'preparing', 'ready'])
        .order('created_at', { ascending: false });

      if (!error && data) {
        setActiveOrders(data);
      }
    };

    fetchActiveOrders();

    // Set up real-time listener
    const channel = supabase
      .channel('order-notifications')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
          filter: `customer_id=eq.${profile.id}`
        },
        (payload) => {
          const updatedOrder = payload.new;
          
          // Only show notification for status changes on active orders
          if (['confirmed', 'preparing', 'ready', 'delivered'].includes(updatedOrder.status)) {
            setHasNewUpdates(true);
          }
          
          // Update active orders list
          fetchActiveOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, profile]);

  const clearNotifications = () => {
    setHasNewUpdates(false);
  };

  return {
    hasNewUpdates,
    activeOrders,
    clearNotifications
  };
}