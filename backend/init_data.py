from .database import Database
from .models import MenuItem, CafeInfo, Event, Review
import asyncio

# Initial data setup based on mock.js
async def initialize_database():
    """Initialize database with mock data"""
    
    # Initialize Menu Items
    menu_items_data = [
        {
            "name": "Classic Espresso",
            "description": "Rich, bold espresso shot made from premium Arabica beans",
            "price": 120,
            "category": "Beverages",
            "image": "https://images.unsplash.com/photo-1510707577719-ae7c14805e76?w=400",
            "is_vegetarian": True,
            "is_available": True
        },
        {
            "name": "Cappuccino Deluxe",
            "description": "Perfect blend of espresso, steamed milk, and rich foam",
            "price": 180,
            "category": "Beverages",
            "image": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
            "is_vegetarian": True,
            "is_available": True
        },
        {
            "name": "Shuttle Special Sandwich",
            "description": "Grilled sandwich with premium ingredients and house sauce",
            "price": 280,
            "category": "Food",
            "image": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
            "is_vegetarian": False,
            "is_available": True
        },
        {
            "name": "Avocado Toast Supreme",
            "description": "Fresh avocado on artisan bread with cherry tomatoes",
            "price": 320,
            "category": "Food",
            "image": "https://images.unsplash.com/photo-1541519869908-4be280b44569?w=400",
            "is_vegetarian": True,
            "is_available": True
        },
        {
            "name": "Chocolate Croissant",
            "description": "Buttery, flaky croissant filled with rich chocolate",
            "price": 150,
            "category": "Pastries",
            "image": "https://images.unsplash.com/photo-1555507036-ab794f4afe5c?w=400",
            "is_vegetarian": True,
            "is_available": True
        },
        {
            "name": "Fresh Berry Smoothie",
            "description": "Blend of seasonal berries with yogurt and honey",
            "price": 220,
            "category": "Beverages",
            "image": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400",
            "is_vegetarian": True,
            "is_available": False
        }
    ]
    
    # Check if menu items already exist
    existing_items = await Database.get_menu_items(available_only=False)
    if not existing_items:
        print("Initializing menu items...")
        for item_data in menu_items_data:
            await Database.create_menu_item(item_data)
        print(f"Created {len(menu_items_data)} menu items")
    
    # Initialize Cafe Information
    cafe_info_data = {
        "name": "ShuttleBites",
        "tagline": "Cloud Kitchen Reimagined",
        "description": "Experience gourmet food and artisan coffee delivered fresh to your doorstep. Our cloud-based cafe brings restaurant-quality meals with the convenience of modern technology.",
        "address": "Serving across Bangalore",
        "phone": "+91 98765 43210",
        "email": "hello@shuttlebites.com",
        "weekday_hours": "7:00 AM - 11:00 PM",
        "weekend_hours": "8:00 AM - 12:00 AM",
        "instagram": "@shuttlebites",
        "facebook": "shuttlebites",
        "twitter": "@shuttlebites"
    }
    
    existing_cafe_info = await Database.get_cafe_info()
    if not existing_cafe_info:
        print("Initializing cafe information...")
        await Database.update_cafe_info(cafe_info_data)
        print("Created cafe information")
    
    # Initialize Events
    events_data = [
        {
            "title": "Weekend Brunch Special",
            "description": "Join us for an exclusive brunch menu featuring seasonal specialties",
            "date": "2025-01-25",
            "time": "10:00 AM - 2:00 PM",
            "image": "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400",
            "is_active": True
        },
        {
            "title": "Coffee Tasting Workshop",
            "description": "Learn about different coffee origins and brewing methods",
            "date": "2025-02-01",
            "time": "3:00 PM - 5:00 PM",
            "image": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
            "is_active": True
        }
    ]
    
    existing_events = await Database.get_events()
    if not existing_events:
        print("Initializing events...")
        for event_data in events_data:
            await Database.create_event(event_data)
        print(f"Created {len(events_data)} events")
    
    # Initialize Reviews
    reviews_data = [
        {
            "customer_name": "Priya Sharma",
            "rating": 5,
            "comment": "Amazing coffee and quick delivery! The Shuttle Special Sandwich was perfect.",
            "profile_image": "https://images.unsplash.com/photo-1494790108755-2616b612b950?w=100",
            "is_approved": True
        },
        {
            "customer_name": "Rahul Verma",
            "rating": 4,
            "comment": "Great quality food and the app is super easy to use. Highly recommend!",
            "profile_image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            "is_approved": True
        },
        {
            "customer_name": "Ananya Singh",
            "rating": 5,
            "comment": "Love the concept! Fresh food delivered fast. The avocado toast is heavenly.",
            "profile_image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
            "is_approved": True
        }
    ]
    
    existing_reviews = await Database.get_reviews()
    if not existing_reviews:
        print("Initializing reviews...")
        for review_data in reviews_data:
            await Database.create_review(review_data)
        print(f"Created {len(reviews_data)} reviews")
    
    print("Database initialization complete!")

# Function to run initialization
def run_init():
    asyncio.run(initialize_database())