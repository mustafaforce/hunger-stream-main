import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, MapPin, Phone, CreditCard } from "lucide-react";

interface CartItemType {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  quantity: number;
  restaurant_id: string;
  restaurant_name: string;
  image_url?: string;
  special_instructions?: string;
}

interface CheckoutFormProps {
  items: CartItemType[];
  restaurant_name: string;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  onBack: () => void;
}

export function CheckoutForm({
  items,
  restaurant_name,
  subtotal,
  deliveryFee,
  tax,
  total,
  onBack
}: CheckoutFormProps) {
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({
    delivery_address: "",
    delivery_phone: "",
    payment_method: "cod",
    notes: ""
  });
  
  const { user, profile } = useAuth();
  const { clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile || items.length === 0) return;

    setLoading(true);

    try {
      // Create the order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_id: profile.id,
          restaurant_id: items[0].restaurant_id,
          subtotal,
          delivery_fee: deliveryFee,
          tax_amount: tax,
          total_amount: total,
          delivery_address: orderData.delivery_address,
          delivery_phone: orderData.delivery_phone,
          payment_method: orderData.payment_method,
          notes: orderData.notes || null,
          status: 'pending',
          payment_status: 'pending'
        } as any)
        .select()
        .single();

      if (orderError) {
        throw orderError;
      }

      // Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        menu_item_id: item.menu_item_id,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
        special_instructions: item.special_instructions || null
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) {
        throw itemsError;
      }

      // Clear cart and show success
      clearCart();
      toast({
        title: "Order placed successfully!",
        description: `Your order from ${restaurant_name} has been placed.`,
      });

      navigate("/orders");

    } catch (error: any) {
      console.error('Error placing order:', error);
      toast({
        title: "Order failed",
        description: error.message || "Failed to place your order. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Checkout Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Delivery Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Delivery Address *</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your full delivery address..."
                  value={orderData.delivery_address}
                  onChange={(e) => setOrderData({...orderData, delivery_address: e.target.value})}
                  required
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your contact number"
                  value={orderData.delivery_phone}
                  onChange={(e) => setOrderData({...orderData, delivery_phone: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="payment">Payment Method</Label>
                <Select 
                  value={orderData.payment_method} 
                  onValueChange={(value) => setOrderData({...orderData, payment_method: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cod">Cash on Delivery</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="digital">Digital Wallet</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Order Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any special instructions for your order..."
                  value={orderData.notes}
                  onChange={(e) => setOrderData({...orderData, notes: e.target.value})}
                  rows={2}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                variant="primary"
                disabled={loading}
              >
                {loading ? "Placing Order..." : `Place Order - ৳${total.toFixed(2)}`}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
            <p className="text-sm text-muted-foreground">
              From {restaurant_name}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Order Items */}
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.quantity}x {item.name}</span>
                  <span>৳{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <Separator />

            {/* Pricing Breakdown */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>৳{subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>৳{deliveryFee.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Tax</span>
                <span>৳{tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>৳{total.toFixed(2)}</span>
            </div>

            {/* Payment Method Info */}
            <div className="bg-muted/50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className="h-4 w-4" />
                <span className="font-medium text-sm">Payment Method</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {orderData.payment_method === 'cod' && 'Cash on Delivery'}
                {orderData.payment_method === 'card' && 'Credit/Debit Card'}
                {orderData.payment_method === 'digital' && 'Digital Wallet'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}