import React, { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { mockGalleryImages } from "../mock";

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ["All", ...new Set(mockGalleryImages.map(img => img.category))];

  const filteredImages = selectedCategory === "All" 
    ? mockGalleryImages 
    : mockGalleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-accent-coconut">
      {/* Header Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-base mb-6">
            Gallery
          </h1>
          <p className="text-xl text-text-subtle-light">
            Take a peek behind the scenes at ShuttleBites. From our kitchen to your doorstep, 
            see how we craft every meal with passion and precision.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <Card 
              key={image.id} 
              className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="p-4">
                <h3 className="font-semibold text-text-base text-sm mb-1">
                  {image.alt}
                </h3>
                <span className="text-xs text-accent-ui-accent font-medium">
                  {image.category}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Gallery Description */}
        <div className="mt-16 bg-white rounded-lg p-8">
          <h2 className="text-2xl font-bold text-text-base mb-6 text-center">
            Behind the Scenes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Kitchen</h3>
              <p className="text-text-subtle-light text-sm">
                State-of-the-art equipment and pristine preparation areas
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Beverages</h3>
              <p className="text-text-subtle-light text-sm">
                Professional coffee machines and brewing equipment
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Food</h3>
              <p className="text-text-subtle-light text-sm">
                Fresh ingredients and artistic plating techniques
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-text-base mb-2">Service</h3>
              <p className="text-text-subtle-light text-sm">
                Careful packaging and efficient delivery systems
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="text-white text-center mt-4">
              <h3 className="text-xl font-semibold">{selectedImage.alt}</h3>
              <p className="text-sm opacity-75">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;