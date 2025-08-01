import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ShoppingCart, Plus, Minus, Shield, Truck, Award } from "lucide-react";
import { useCart } from "@/hooks/useCart";

// Mock product data (in a real app, this would come from an API)
const mockProduct = {
  id: "1",
  name: "GlyphoPro Max",
  description: "Powerful systemic herbicide for broadleaf and grass weeds. This professional-grade solution provides effective control of unwanted vegetation while being safe for targeted application.",
  price: 45.99,
  image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600",
  category: "herbicides",
  unit: "1L",
  inStock: true,
  features: [
    "Systemic action for complete weed control",
    "Effective against both broadleaf and grass weeds",
    "Rainfast within 1 hour of application",
    "No soil residual activity",
    "Professional grade formulation"
  ],
  specifications: {
    "Active Ingredient": "Glyphosate 41%",
    "Formulation": "Soluble Liquid",
    "Coverage": "Up to 2,000 sq ft per liter",
    "Application Rate": "2-4ml per liter of water",
    "Re-entry Period": "4 hours after application"
  },
  safetyInfo: [
    "Wear protective clothing during application",
    "Avoid contact with skin and eyes",
    "Do not apply in windy conditions",
    "Keep away from children and pets",
    "Store in original container"
  ]
};

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  // In a real app, you'd fetch the product based on the ID
  const product = mockProduct;

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change));
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      unit: product.unit
    }, quantity);
  };

  return (
    <div className="container py-8 px-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground animate-fade-in">
        <Link to="/products" className="flex items-center gap-1 hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="animate-scale-in">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div className="space-y-6 animate-slide-up">
          {/* Header */}
          <div>
            <Badge className="mb-2 capitalize">{product.category}</Badge>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
              <Badge variant="outline">{product.unit}</Badge>
              {product.inStock ? (
                <Badge className="bg-green-100 text-green-800 border-green-300">In Stock</Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          {/* Quantity and Add to Cart */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleQuantityChange(1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full hover-lift"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </Button>
          </Card>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-lg bg-muted/30">
              <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Safe & Certified</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/30">
              <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Fast Delivery</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/30">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Professional Grade</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="mt-12 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Features */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Specifications */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Specifications</h3>
              <div className="space-y-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="text-sm">
                    <div className="font-medium text-foreground">{key}</div>
                    <div className="text-muted-foreground">{value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Safety Information */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Safety Information</h3>
              <ul className="space-y-2">
                {product.safetyInfo.map((info, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-warning mt-2 flex-shrink-0" />
                    {info}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}