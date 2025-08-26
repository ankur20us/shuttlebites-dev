// Mock data for ShuttleBites Cafe

export const mockMenuItems = [
  {
    id: 1,
    name: "Classic Espresso",
    description: "Rich, bold espresso shot made from premium Arabica beans",
    price: 120,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e76?w=400",
    isVegetarian: true,
    isAvailable: true
  },
  {
    id: 2,
    name: "Cappuccino Deluxe",
    description: "Perfect blend of espresso, steamed milk, and rich foam",
    price: 180,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    isVegetarian: true,
    isAvailable: true
  },
  {
    id: 3,
    name: "Shuttle Special Sandwich",
    description: "Grilled sandwich with premium ingredients and house sauce",
    price: 280,
    category: "Food",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
    isVegetarian: false,
    isAvailable: true
  },
  {
    id: 4,
    name: "Avocado Toast Supreme",
    description: "Fresh avocado on artisan bread with cherry tomatoes",
    price: 320,
    category: "Food",
    image: "https://images.unsplash.com/photo-1541519869908-4be280b44569?w=400",
    isVegetarian: true,
    isAvailable: true
  },
  {
    id: 5,
    name: "Chocolate Croissant",
    description: "Buttery, flaky croissant filled with rich chocolate",
    price: 150,
    category: "Pastries",
    image: "https://images.unsplash.com/photo-1555507036-ab794f4afe5c?w=400",
    isVegetarian: true,
    isAvailable: true
  },
  {
    id: 6,
    name: "Fresh Berry Smoothie",
    description: "Blend of seasonal berries with yogurt and honey",
    price: 220,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400",
    isVegetarian: true,
    isAvailable: false
  }
];

export const mockReviews = [
  {
    id: 1,
    customerName: "Priya Sharma",
    rating: 5,
    comment: "Amazing coffee and quick delivery! The Shuttle Special Sandwich was perfect.",
    date: "2025-01-15",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b950?w=100"
  },
  {
    id: 2,
    customerName: "Rahul Verma",
    rating: 4,
    comment: "Great quality food and the app is super easy to use. Highly recommend!",
    date: "2025-01-12",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
  },
  {
    id: 3,
    customerName: "Ananya Singh",
    rating: 5,
    comment: "Love the concept! Fresh food delivered fast. The avocado toast is heavenly.",
    date: "2025-01-10",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
  }
];

export const mockGalleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500",
    alt: "Fresh ingredients preparation",
    category: "Kitchen"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    alt: "Artisan coffee brewing",
    category: "Beverages"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500",
    alt: "Gourmet food plating",
    category: "Food"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
    alt: "Delivery packaging",
    category: "Service"
  }
];

export const mockEvents = [
  {
    id: 1,
    title: "Weekend Brunch Special",
    description: "Join us for an exclusive brunch menu featuring seasonal specialties",
    date: "2025-01-25",
    time: "10:00 AM - 2:00 PM",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400",
    isActive: true
  },
  {
    id: 2,
    title: "Coffee Tasting Workshop",
    description: "Learn about different coffee origins and brewing methods",
    date: "2025-02-01",
    time: "3:00 PM - 5:00 PM",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
    isActive: true
  }
];

export const mockCafeInfo = {
  name: "ShuttleBites",
  tagline: "Cloud Kitchen Reimagined",
  description: "Experience gourmet food and artisan coffee delivered fresh to your doorstep. Our cloud-based cafe brings restaurant-quality meals with the convenience of modern technology.",
  address: "Serving across Bangalore",
  phone: "+91 98765 43210",
  email: "hello@shuttlebites.com",
  hours: {
    weekdays: "7:00 AM - 11:00 PM",
    weekends: "8:00 AM - 12:00 AM"
  },
  socialMedia: {
    instagram: "@shuttlebites",
    facebook: "shuttlebites",
    twitter: "@shuttlebites"
  }
};

export const mockCart = [
  {
    id: 1,
    item: mockMenuItems[0],
    quantity: 2,
    notes: ""
  },
  {
    id: 3,
    item: mockMenuItems[2],
    quantity: 1,
    notes: "Extra sauce please"
  }
];

export const mockUpiDetails = {
  upiId: "shuttlebites@paytm",
  qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=shuttlebites@paytm%26pn=ShuttleBites%26cu=INR",
  merchantName: "ShuttleBites"
};