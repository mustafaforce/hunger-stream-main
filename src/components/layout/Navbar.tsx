import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  ShoppingCart, 
  User, 
  MapPin,
  Menu,
  X,
  Utensils,
  LogOut,
  Clock
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useOrderNotifications } from "@/hooks/useOrderNotifications";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { user, profile, loading } = useAuth();
  const { items } = useCart();
  const { hasNewUpdates, clearNotifications } = useOrderNotifications();
  const { toast } = useToast();

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleViewOrders = () => {
    clearNotifications();
    navigate('/order-tracking');
  };

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast({
        title: "Signed out successfully",
        description: "You have been logged out of your account",
      });
      navigate('/');
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive"
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Utensils className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">FoodStream</span>
          </Link>

          {/* Search Bar - Desktop (always show for non-authenticated or customers) */}
          {(!user || profile?.role !== 'restaurant') && (
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search restaurants, cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-muted/50 border-border focus:bg-background"
                />
              </div>
            </form>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Location (only for authenticated customers) */}
            {user && profile?.role !== 'restaurant' && (
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                Deliver to...
              </Button>
            )}

            {/* Cart (only for authenticated customers) */}
            {user && profile?.role !== 'restaurant' && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/cart")}
                className="relative"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {cartItemCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            )}

            {/* View Orders (only for authenticated customers) */}
            {user && profile?.role === 'customer' && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleViewOrders}
                className="relative"
              >
                <Clock className="h-4 w-4 mr-2" />
                View Orders
                {hasNewUpdates && (
                  <div className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full" />
                )}
              </Button>
            )}

            {/* User Menu */}
            {user ? (
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate(profile?.role === 'admin' ? '/admin' : profile?.role === 'restaurant' ? '/restaurant/dashboard' : '/profile')}
                >
                  <User className="h-4 w-4 mr-2" />
                  {profile?.full_name || 'Profile'}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={handleSignOut}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button variant="primary" size="sm" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border">
            {/* Mobile Search (always show for non-authenticated or customers) */}
            {(!user || profile?.role !== 'restaurant') && (
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search restaurants, cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </form>
            )}

            <div className="flex flex-col space-y-2">
              {/* Location (only for authenticated customers) */}
              {user && profile?.role !== 'restaurant' && (
                <Button variant="ghost" className="justify-start">
                  <MapPin className="h-4 w-4 mr-2" />
                  Deliver to...
                </Button>
              )}
              
              {/* Cart (only for authenticated customers) */}
              {user && profile?.role !== 'restaurant' && (
                <Button 
                  variant="ghost" 
                  className="justify-start relative"
                  onClick={() => navigate("/cart")}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart
                  {cartItemCount > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              )}

              {user ? (
                <div className="space-y-2">
                  <Button 
                    variant="ghost" 
                    className="justify-start w-full"
                    onClick={() => navigate(profile?.role === 'restaurant' ? '/restaurant/dashboard' : '/profile')}
                  >
                    <User className="h-4 w-4 mr-2" />
                    {profile?.full_name || 'Profile'}
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="justify-start w-full text-muted-foreground hover:text-foreground"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button variant="primary" onClick={() => navigate("/auth")}>
                  Sign In
                </Button>
              )}

              {/* View Orders (only for authenticated customers) */}
              {user && profile?.role === 'customer' && (
                <Button 
                  variant="ghost" 
                  className="justify-start relative"
                  onClick={handleViewOrders}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  View Orders
                  {hasNewUpdates && (
                    <div className="absolute top-2 right-4 h-2 w-2 bg-red-500 rounded-full" />
                  )}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}