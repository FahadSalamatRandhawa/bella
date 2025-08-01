import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  size: string;
  inStock: boolean;
  featured: boolean;
}

const initialProducts: Product[] = [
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
  }
];

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    size: "",
    inStock: true,
    featured: false
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      size: "",
      inStock: true,
      featured: false
    });
  };

  const handleAddProduct = () => {
    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      image: formData.image || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400",
      category: formData.category,
      size: formData.size,
      inStock: formData.inStock,
      featured: formData.featured
    };

    setProducts(prev => [...prev, newProduct]);
    resetForm();
    setIsAddDialogOpen(false);
    toast({
      title: "Success",
      description: "Product added successfully"
    });
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      size: product.size,
      inStock: product.inStock,
      featured: product.featured
    });
  };

  const handleUpdateProduct = () => {
    if (!editingProduct || !formData.name || !formData.description || !formData.price || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const updatedProduct: Product = {
      id: editingProduct.id,
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      image: formData.image || editingProduct.image,
      category: formData.category,
      size: formData.size,
      inStock: formData.inStock,
      featured: formData.featured
    };

    setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p));
    resetForm();
    setEditingProduct(null);
    toast({
      title: "Success",
      description: "Product updated successfully"
    });
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast({
      title: "Success",
      description: "Product deleted successfully"
    });
  };

  const ProductForm = () => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Product Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          placeholder="Enter product name"
        />
      </div>

      <div>
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Enter product description"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="price">Price (PKR) *</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => handleInputChange("price", e.target.value)}
            placeholder="0"
          />
        </div>

        <div>
          <Label htmlFor="category">Category *</Label>
          <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="shoes">Shoes</SelectItem>
              <SelectItem value="handbags">Handbags</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="size">Size/Variant</Label>
          <Input
            id="size"
            value={formData.size}
            onChange={(e) => handleInputChange("size", e.target.value)}
            placeholder="e.g., Various, Small, Medium"
          />
        </div>

        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input
            id="image"
            value={formData.image}
            onChange={(e) => handleInputChange("image", e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="inStock"
            checked={formData.inStock}
            onChange={(e) => handleInputChange("inStock", e.target.checked)}
          />
          <Label htmlFor="inStock">In Stock</Label>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="featured"
            checked={formData.featured}
            onChange={(e) => handleInputChange("featured", e.target.checked)}
          />
          <Label htmlFor="featured">Featured Product</Label>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => {
            resetForm();
            setIsAddDialogOpen(false);
            setEditingProduct(null);
          }}
        >
          Cancel
        </Button>
        <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct}>
          {editingProduct ? "Update Product" : "Add Product"}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="container py-16 px-4">
      <div className="max-w-6xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Manage Products</h1>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
              </DialogHeader>
              <ProductForm />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="hover-lift">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.featured && (
                    <Badge className="absolute top-2 left-2 bg-secondary">
                      Featured
                    </Badge>
                  )}
                  {!product.inStock && (
                    <Badge className="absolute top-2 right-2 bg-destructive">
                      Out of Stock
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <Badge variant="outline">
                    {product.size}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xl font-bold text-primary">
                    PKR {product.price.toLocaleString()}
                  </div>
                  <Badge variant={product.category === "shoes" ? "default" : "secondary"}>
                    {product.category}
                  </Badge>
                </div>
                <div className="flex justify-end space-x-2">
                  <Dialog open={editingProduct?.id === product.id} onOpenChange={(open) => {
                    if (!open) setEditingProduct(null);
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditProduct(product)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Edit Product</DialogTitle>
                      </DialogHeader>
                      <ProductForm />
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              Get started by adding your first product.
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Product
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}