import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Menu, 
  ShoppingBag, 
  User, 
  Sparkles, 
  Home, 
  Package, 
  Settings,
  Phone,
  Info,
  Heart,
  X
} from "lucide-react";
import { useCart } from "@/hooks/useCart";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Products", href: "/products", icon: Package },
  { name: "About", href: "/about", icon: Info },
  { name: "Contact", href: "/contact", icon: Phone },
];

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { items, getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Sparkles className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-primary rounded-full animate-float"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-playfair font-bold text-xl elegant-text">Bella Rose</span>
              <span className="text-xs text-muted-foreground -mt-1">BOUTIQUE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 font-medium">
            <Link
              to="/"
              className={`relative transition-all duration-300 hover:text-primary ${
                location.pathname === "/" 
                  ? "text-primary after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-primary after:bottom-0 after:left-0 after:rounded-full" 
                  : "text-muted-foreground hover:after:content-[''] hover:after:absolute hover:after:w-full hover:after:h-0.5 hover:after:bg-primary/50 hover:after:bottom-0 hover:after:left-0 hover:after:rounded-full hover:after:transition-all"
              }`}
            >
              Home
            </Link>
            <Link
              to="/products"
              className={`relative transition-all duration-300 hover:text-primary ${
                location.pathname === "/products" 
                  ? "text-primary after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-primary after:bottom-0 after:left-0 after:rounded-full" 
                  : "text-muted-foreground hover:after:content-[''] hover:after:absolute hover:after:w-full hover:after:h-0.5 hover:after:bg-primary/50 hover:after:bottom-0 hover:after:left-0 hover:after:rounded-full hover:after:transition-all"
              }`}
            >
              Products
            </Link>
            <Link
              to="/about"
              className={`relative transition-all duration-300 hover:text-primary ${
                location.pathname === "/about" 
                  ? "text-primary after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-primary after:bottom-0 after:left-0 after:rounded-full" 
                  : "text-muted-foreground hover:after:content-[''] hover:after:absolute hover:after:w-full hover:after:h-0.5 hover:after:bg-primary/50 hover:after:bottom-0 hover:after:left-0 hover:after:rounded-full hover:after:transition-all"
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`relative transition-all duration-300 hover:text-primary ${
                location.pathname === "/contact" 
                  ? "text-primary after:content-[''] after:absolute after:w-full after:h-0.5 after:bg-primary after:bottom-0 after:left-0 after:rounded-full" 
                  : "text-muted-foreground hover:after:content-[''] hover:after:absolute hover:after:w-full hover:after:h-0.5 hover:after:bg-primary/50 hover:after:bottom-0 hover:after:left-0 hover:after:rounded-full hover:after:transition-all"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Button variant="ghost" size="sm" className="relative hover:bg-secondary/20 hover:text-primary">
              <Heart className="h-5 w-5" />
              <Badge variant="secondary" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                0
              </Badge>
            </Button>
            
            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative hover:bg-secondary/20 hover:text-primary">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge variant="default" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-primary hover:bg-primary">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Admin Login */}
            <Link to="/admin">
              <Button variant="ghost" size="sm" className="hover:bg-secondary/20 hover:text-primary">
                <User className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden hover:bg-secondary/20"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'} border-t border-border/40 bg-background/95 backdrop-blur`}>
          <div className="container px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-gradient-elegant">
        <div className="container py-12 px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="relative">
                  <Sparkles className="h-8 w-8 text-primary" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-primary rounded-full"></div>
                </div>
                <div>
                  <span className="font-playfair font-bold text-lg elegant-text">Bella Rose</span>
                  <p className="text-xs text-muted-foreground">BOUTIQUE</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Curating elegant shoes and sophisticated handbags for the discerning woman who values timeless style.
              </p>
            </div>
            
            <div>
              <h3 className="font-playfair font-semibold mb-4 text-foreground">Collections</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
                <li><Link to="/products?category=shoes" className="hover:text-primary transition-colors">Elegant Shoes</Link></li>
                <li><Link to="/products?category=handbags" className="hover:text-primary transition-colors">Designer Handbags</Link></li>
                <li><Link to="/products?featured=true" className="hover:text-primary transition-colors">Featured Items</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-playfair font-semibold mb-4 text-foreground">Boutique</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Visit Us</Link></li>
                <li><Link to="/admin" className="hover:text-primary transition-colors">Partner Portal</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-playfair font-semibold mb-4 text-foreground">Visit Our Boutique</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>✨ info@bellaroseboutique.pk</p>
                <p>📞 +92 42 3587-1234</p>
                <p>📍 DHA Phase 2, Lahore<br />Punjab, Pakistan</p>
                <p className="text-xs mt-3 text-primary">Free delivery on orders above PKR 5,000</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Bella Rose Boutique. All rights reserved. | Crafted with ✨ for elegant women</p>
          </div>
        </div>
      </footer>
    </div>
  );
}