import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, ShoppingCart, Leaf } from "lucide-react";
import { useCart } from "@/hooks/useCart";

// Mock product data
const mockProducts = [
  {
    id: "1",
    name: "Classic Leather Sneakers",
    description: "Premium leather sneakers with comfortable cushioning for everyday wear",
    price: 8500,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    category: "shoes",
    size: "Various",
    inStock: true,
    featured: true
  },
  {
    id: "2", 
    name: "Designer Handbag Collection",
    description: "Elegant designer handbag with premium materials and spacious interior",
    price: 12000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "handbags",
    size: "Medium",
    inStock: true,
    featured: false
  },
  {
    id: "3",
    name: "Running Sports Shoes",
    description: "High-performance running shoes with advanced cushioning technology",
    price: 6500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "shoes", 
    size: "Various",
    inStock: true,
    featured: true
  },
  {
    id: "4",
    name: "Luxury Evening Clutch",
    description: "Sophisticated evening clutch perfect for formal occasions",
    price: 4500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
    category: "handbags",
    size: "Small",
    inStock: false,
    featured: false
  },
  {
    id: "5",
    name: "Canvas High-Tops",
    description: "Casual canvas high-top shoes perfect for street style",
    price: 3500,
    image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=400",
    category: "shoes",
    size: "Various",
    inStock: true,
    featured: false
  },
  {
    id: "6",
    name: "Professional Tote Bag",
    description: "Spacious tote bag ideal for work and professional settings",
    price: 7500,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "handbags",
    size: "Large", 
    inStock: true,
    featured: true
  }
];

const categories = [
  { value: "all", label: "All Categories" },
  { value: "shoes", label: "Shoes" },
  { value: "handbags", label: "Handbags" }
];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const { addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    let filtered = mockProducts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      unit: product.size
    });
  };

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl font-bold mb-4">Shoes & Ladies Handbags</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore our exquisite collection of fashionable footwear and elegant handbags designed for the modern woman.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 rounded-lg bg-muted/30 animate-slide-up">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name A-Z</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <Card 
            key={product.id} 
            className="group hover-lift shadow-soft animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.featured && (
                  <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">
                    Featured
                  </Badge>
                )}
                {!product.inStock && (
                  <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-2">
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  <Link to={`/products/${product.id}`}>{product.name}</Link>
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {product.size}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-primary">
                  PKR {product.price.toLocaleString()}
                </div>
                <Button
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  className="hover-lift"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No results */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <Leaf className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}