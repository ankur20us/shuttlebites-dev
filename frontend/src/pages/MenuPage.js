import React, { useState } from "react";
import { Plus, Filter, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { mockMenuItems } from "../mock";
import { useCart } from "../context/CartContext";
import { toast } from "../components/ui/use-toast";

const MenuPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart } = useCart();

  const categories = ["All", ...new Set(mockMenuItems.map(item => item.category))];

  const filteredItems = mockMenuItems.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && item.isAvailable;
  });

  const handleAddToCart = (item) => {
    addToCart(item, 1);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your cart.`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen bg-accent-coconut py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-base mb-4">Our Menu</h1>
          <p className="text-text-subtle-light text-lg max-w-2xl mx-auto">
            Discover our carefully crafted selection of gourmet food and artisan beverages, 
            made fresh and delivered to your doorstep.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-subtle-light" size={20} />
            <Input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                <Filter className="mr-2" size={16} />
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                {item.isVegetarian && (
                  <Badge className="absolute top-2 left-2 bg-green-500">
                    Veg
                  </Badge>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-text-base">
                    {item.name}
                  </h3>
                  <span className="text-2xl font-bold text-accent-ui-accent">
                    ₹{item.price}
                  </span>
                </div>
                <p className="text-text-subtle-light mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                  <Button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center gap-2"
                    disabled={!item.isAvailable}
                  >
                    <Plus size={16} />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No results message */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-subtle-light text-lg">
              No items found matching your criteria.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              variant="outline"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Menu Categories Info */}
        <div className="mt-16 bg-white rounded-lg p-8">
          <h2 className="text-2xl font-bold text-text-base mb-6 text-center">
            Our Specialties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Beverages</h3>
              <p className="text-text-subtle-light text-sm">
                Artisan coffee and refreshing drinks made with premium ingredients
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Food</h3>
              <p className="text-text-subtle-light text-sm">
                Gourmet meals crafted with fresh, locally sourced ingredients
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Pastries</h3>
              <p className="text-text-subtle-light text-sm">
                Freshly baked pastries and desserts made daily in our kitchen
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;