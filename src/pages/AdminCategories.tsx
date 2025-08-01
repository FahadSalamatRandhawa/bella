import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Tags, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
  color: string;
}

const initialCategories: Category[] = [
  {
    id: "1",
    name: "Shoes",
    description: "All types of footwear including sneakers, formal shoes, boots, and casual wear",
    productCount: 4,
    color: "bg-blue-500"
  },
  {
    id: "2",
    name: "Handbags",
    description: "Premium handbags, purses, clutches, and bags for all occasions",
    productCount: 2,
    color: "bg-pink-500"
  }
];

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "bg-gray-500"
  });

  const colorOptions = [
    { value: "bg-blue-500", label: "Blue" },
    { value: "bg-pink-500", label: "Pink" },
    { value: "bg-green-500", label: "Green" },
    { value: "bg-purple-500", label: "Purple" },
    { value: "bg-orange-500", label: "Orange" },
    { value: "bg-red-500", label: "Red" },
    { value: "bg-teal-500", label: "Teal" },
    { value: "bg-indigo-500", label: "Indigo" }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      color: "bg-gray-500"
    });
  };

  const handleAddCategory = () => {
    if (!formData.name || !formData.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newCategory: Category = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      productCount: 0,
      color: formData.color
    };

    setCategories(prev => [...prev, newCategory]);
    resetForm();
    setIsAddDialogOpen(false);
    toast({
      title: "Success",
      description: "Category added successfully"
    });
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      color: category.color
    });
  };

  const handleUpdateCategory = () => {
    if (!editingCategory || !formData.name || !formData.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const updatedCategory: Category = {
      id: editingCategory.id,
      name: formData.name,
      description: formData.description,
      productCount: editingCategory.productCount,
      color: formData.color
    };

    setCategories(prev => prev.map(c => c.id === editingCategory.id ? updatedCategory : c));
    resetForm();
    setEditingCategory(null);
    toast({
      title: "Success",
      description: "Category updated successfully"
    });
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    toast({
      title: "Success",
      description: "Category deleted successfully"
    });
  };

  const CategoryForm = () => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Category Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          placeholder="Enter category name"
        />
      </div>

      <div>
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Enter category description"
        />
      </div>

      <div>
        <Label htmlFor="color">Category Color</Label>
        <div className="grid grid-cols-4 gap-2 mt-2">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              type="button"
              onClick={() => handleInputChange("color", color.value)}
              className={`w-full h-10 rounded-md ${color.value} ${
                formData.color === color.value ? "ring-2 ring-offset-2 ring-primary" : ""
              }`}
              title={color.label}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => {
            resetForm();
            setIsAddDialogOpen(false);
            setEditingCategory(null);
          }}
        >
          Cancel
        </Button>
        <Button onClick={editingCategory ? handleUpdateCategory : handleAddCategory}>
          {editingCategory ? "Update Category" : "Add Category"}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="container py-16 px-4">
      <div className="max-w-4xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Manage Categories</h1>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Add New Category</DialogTitle>
              </DialogHeader>
              <CategoryForm />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="hover-lift">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${category.color}`} />
                    {category.name}
                  </CardTitle>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Package className="h-3 w-3" />
                    {category.productCount} products
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  {category.description}
                </p>
                <div className="flex justify-end space-x-2">
                  <Dialog open={editingCategory?.id === category.id} onOpenChange={(open) => {
                    if (!open) setEditingCategory(null);
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCategory(category)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Edit Category</DialogTitle>
                      </DialogHeader>
                      <CategoryForm />
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteCategory(category.id)}
                    disabled={category.productCount > 0}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
                {category.productCount > 0 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Cannot delete category with products
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-12">
            <Tags className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No categories found</h3>
            <p className="text-muted-foreground mb-4">
              Get started by creating your first product category.
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Category
            </Button>
          </div>
        )}

        {/* Quick Stats */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tags className="h-5 w-5" />
              Category Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{categories.length}</div>
                <p className="text-sm text-muted-foreground">Total Categories</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {categories.reduce((sum, cat) => sum + cat.productCount, 0)}
                </div>
                <p className="text-sm text-muted-foreground">Total Products</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {categories.filter(cat => cat.productCount > 0).length}
                </div>
                <p className="text-sm text-muted-foreground">Active Categories</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {categories.length > 0 ? Math.round(categories.reduce((sum, cat) => sum + cat.productCount, 0) / categories.length) : 0}
                </div>
                <p className="text-sm text-muted-foreground">Avg Products/Category</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}