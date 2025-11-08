import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/layout/Navbar";
import { Plus, Store, Menu, Clock, MapPin, Phone, Star, DollarSign } from "lucide-react";

interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  cuisine_type: string;
  logo_url?: string;
  banner_url?: string;
  is_approved: boolean;
  is_active: boolean;
  delivery_fee: number;
  minimum_order: number;
  delivery_time_min: number;
  delivery_time_max: number;
  rating: number;
  total_ratings: number;
}

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  category_id?: string;
  is_available: boolean;
  preparation_time: number;
  is_vegetarian: boolean;
  is_vegan: boolean;
  allergens: string[];
  calories?: number;
}

interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  sort_order: number;
  is_active: boolean;
}

export default function RestaurantDashboard() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Redirect if not restaurant owner
  useEffect(() => {
    if (!user || !profile) return;
    if (profile.role !== 'restaurant') {
      navigate('/');
      return;
    }
  }, [user, profile, navigate]);

  // Fetch restaurant data
  useEffect(() => {
    if (!profile?.id) {
      setLoading(false);
      return;
    }
    fetchRestaurantData();
  }, [profile?.id]);

  // Order management functions
  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Order ${newStatus} successfully`,
      });

      // Refresh orders
      fetchRestaurantData();
    } catch (error: any) {
      console.error('Error updating order status:', error);
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive"
      });
    }
  };

  // Set up real-time order updates
  useEffect(() => {
    if (!restaurant?.id) return;

    const channel = supabase
      .channel('restaurant-orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `restaurant_id=eq.${restaurant.id}`
        },
        (payload) => {
          console.log('Order update received:', payload);
          fetchRestaurantData(); // Refresh orders
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [restaurant?.id]);

  const fetchRestaurantData = async () => {
    if (!profile?.id) {
      setLoading(false);
      return;
    }
    
    try {
      // Fetch restaurant
      const { data: restaurantData, error: restaurantError } = await supabase
        .from('restaurants')
        .select('*')
        .eq('owner_id', profile.id)
        .single();

      if (restaurantError && restaurantError.code !== 'PGRST116') {
        throw restaurantError;
      }

      setRestaurant(restaurantData);

      if (restaurantData) {
        // Fetch menu categories
        const { data: categoriesData, error: categoriesError } = await supabase
          .from('menu_categories')
          .select('*')
          .eq('restaurant_id', restaurantData.id)
          .order('sort_order');

        if (categoriesError) throw categoriesError;
        setCategories(categoriesData || []);

        // Fetch menu items
        const { data: itemsData, error: itemsError } = await supabase
          .from('menu_items')
          .select('*')
          .eq('restaurant_id', restaurantData.id)
          .order('sort_order');

        if (itemsError) throw itemsError;
        setMenuItems(itemsData || []);

        // Fetch recent orders
        const { data: ordersData, error: ordersError } = await supabase
          .from('orders')
          .select(`
            *,
            profiles!orders_customer_id_fkey(full_name, phone),
            order_items(
              *,
              menu_items(name)
            )
          `)
          .eq('restaurant_id', restaurantData.id)
          .order('created_at', { ascending: false })
          .limit(10);

        if (ordersError) throw ordersError;
        setOrders(ordersData || []);
      }
    } catch (error: any) {
      console.error('Error fetching restaurant data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch restaurant data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gradient-subtle p-6">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <Store className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <CardTitle className="text-2xl">Welcome to Restaurant Dashboard</CardTitle>
              <p className="text-muted-foreground">
                You haven't set up your restaurant yet. Let's get started!
              </p>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => navigate('/restaurant/setup')} 
                className="w-full"
                variant="primary"
              >
                <Plus className="h-4 w-4 mr-2" />
                Set Up My Restaurant
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {restaurant.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>{restaurant.rating.toFixed(1)} ({restaurant.total_ratings} reviews)</span>
                </div>
                <Badge variant={restaurant.is_approved ? "default" : "secondary"}>
                  {restaurant.is_approved ? "Approved" : "Pending Approval"}
                </Badge>
                <Badge variant={restaurant.is_active ? "default" : "destructive"}>
                  {restaurant.is_active ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
            <Button onClick={() => navigate('/restaurant/settings')} variant="outline">
              Edit Restaurant
            </Button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{orders.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Recent orders
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Menu Items</CardTitle>
                  <Menu className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{menuItems.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Available items
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{restaurant.rating.toFixed(1)}</div>
                  <p className="text-xs text-muted-foreground">
                    {restaurant.total_ratings} total reviews
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No orders yet
                  </p>
                ) : (
                  <div className="space-y-4">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">Order #{order.order_number}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.profiles?.full_name} • ৳{order.total_amount.toFixed(2)}
                          </p>
                        </div>
                        <Badge 
                          variant={
                            order.status === 'delivered' ? 'default' :
                            order.status === 'preparing' ? 'secondary' :
                            order.status === 'cancelled' ? 'destructive' : 'outline'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Menu Tab */}
          <TabsContent value="menu" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Menu Management</h2>
              <div className="space-x-2">
                <Button onClick={() => navigate('/restaurant/menu/category/new')} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
                <Button onClick={() => navigate('/restaurant/menu/item/new')} variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Menu Item
                </Button>
              </div>
            </div>

            {categories.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Menu className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No categories yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first menu category to organize your items
                  </p>
                  <Button onClick={() => navigate('/restaurant/menu/category/new')} variant="primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Menu items without category */}
                {menuItems.filter(item => !item.category_id).length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Uncategorized Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {menuItems
                          .filter(item => !item.category_id)
                          .map((item) => (
                            <div key={item.id} className="border rounded-lg p-4">
                              {item.image_url && (
                                <img 
                                  src={item.image_url} 
                                  alt={item.name}
                                  className="w-full h-32 object-cover rounded-md mb-3"
                                />
                              )}
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="font-bold">৳{item.price.toFixed(2)}</span>
                                <Badge variant={item.is_available ? "default" : "secondary"}>
                                  {item.is_available ? "Available" : "Unavailable"}
                                </Badge>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="w-full mt-2"
                                onClick={() => navigate(`/restaurant/menu/item/edit/${item.id}`)}
                              >
                                Edit
                              </Button>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Categorized menu items */}
                {categories.map((category) => (
                  <Card key={category.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {category.name}
                        <Button variant="ghost" size="sm">
                          Edit Category
                        </Button>
                      </CardTitle>
                      {category.description && (
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {menuItems
                          .filter(item => item.category_id === category.id)
                          .map((item) => (
                            <div key={item.id} className="border rounded-lg p-4">
                              {item.image_url && (
                                <img 
                                  src={item.image_url} 
                                  alt={item.name}
                                  className="w-full h-32 object-cover rounded-md mb-3"
                                />
                              )}
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="font-bold">৳{item.price.toFixed(2)}</span>
                                <Badge variant={item.is_available ? "default" : "secondary"}>
                                  {item.is_available ? "Available" : "Unavailable"}
                                </Badge>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="w-full mt-2"
                                onClick={() => navigate(`/restaurant/menu/item/edit/${item.id}`)}
                              >
                                Edit
                              </Button>
                            </div>
                          ))}
                        {menuItems.filter(item => item.category_id === category.id).length === 0 && (
                          <div className="col-span-full text-center py-8 text-muted-foreground">
                            No items in this category yet
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <h2 className="text-2xl font-bold">Order Management</h2>
            
            {orders.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No orders yet</h3>
                  <p className="text-muted-foreground">
                    Orders will appear here when customers place them
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Order #{order.order_number}</CardTitle>
                        <Badge 
                          variant={
                            order.status === 'delivered' ? 'default' :
                            order.status === 'preparing' ? 'secondary' :
                            order.status === 'cancelled' ? 'destructive' : 'outline'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Customer: {order.profiles?.full_name}</p>
                        <p>Phone: {order.delivery_phone}</p>
                        <p>Address: {order.delivery_address}</p>
                        <p>Order Time: {new Date(order.created_at).toLocaleString()}</p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 mb-4">
                        {order.order_items?.map((item: any, index: number) => (
                          <div key={index} className="flex justify-between">
                            <span>{item.quantity}x {item.menu_items?.name}</span>
                            <span>৳{item.total_price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between border-t pt-4">
                        <span className="font-bold">Total: ৳{order.total_amount.toFixed(2)}</span>
                         <div className="space-x-2">
                           {order.status === 'pending' && (
                             <>
                               <Button 
                                 variant="outline" 
                                 size="sm"
                                 onClick={() => updateOrderStatus(order.id, 'confirmed')}
                               >
                                 Accept
                               </Button>
                               <Button 
                                 variant="destructive" 
                                 size="sm"
                                 onClick={() => updateOrderStatus(order.id, 'cancelled')}
                               >
                                 Reject
                               </Button>
                             </>
                           )}
                           {order.status === 'confirmed' && (
                             <Button 
                               variant="default" 
                               size="sm"
                               onClick={() => updateOrderStatus(order.id, 'preparing')}
                             >
                               Mark as Preparing
                             </Button>
                           )}
                           {order.status === 'preparing' && (
                             <Button 
                               variant="default" 
                               size="sm"
                               onClick={() => updateOrderStatus(order.id, 'ready')}
                             >
                               Ready for Delivery
                             </Button>
                           )}
                           {order.status === 'ready' && (
                             <Button 
                               variant="default" 
                               size="sm"
                               onClick={() => updateOrderStatus(order.id, 'delivered')}
                             >
                               Mark as Delivered
                             </Button>
                           )}
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Analytics</h2>
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">Analytics coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}