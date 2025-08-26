from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional
import os
from datetime import datetime
from models import MenuItem, CafeInfo, Event, Order, AdminUser, Review

# Database connection - will be initialized in server.py
client = None
db = None

def init_database():
    """Initialize database connection"""
    global client, db
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
def get_collections():
    """Get database collections"""
    return {
        'menu_items': db.menu_items,
        'cafe_info': db.cafe_info,
        'events': db.events,
        'orders': db.orders,
        'order_items': db.order_items,
        'admin_users': db.admin_users,
        'reviews': db.reviews
    }

class Database:
    
    # Menu Items Operations
    @staticmethod
    async def get_menu_items(available_only: bool = True) -> List[MenuItem]:
        collections = get_collections()
        query = {"is_available": True} if available_only else {}
        cursor = collections['menu_items'].find(query)
        items = await cursor.to_list(1000)
        return [MenuItem(**item) for item in items]
    
    @staticmethod
    async def get_menu_item(item_id: str) -> Optional[MenuItem]:
        item = await menu_items_collection.find_one({"id": item_id})
        return MenuItem(**item) if item else None
    
    @staticmethod
    async def create_menu_item(item_data: dict) -> MenuItem:
        item = MenuItem(**item_data)
        await menu_items_collection.insert_one(item.dict())
        return item
    
    @staticmethod
    async def update_menu_item(item_id: str, update_data: dict) -> Optional[MenuItem]:
        update_data["updated_at"] = datetime.utcnow()
        result = await menu_items_collection.update_one(
            {"id": item_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_menu_item(item_id)
        return None
    
    @staticmethod
    async def delete_menu_item(item_id: str) -> bool:
        result = await menu_items_collection.delete_one({"id": item_id})
        return result.deleted_count > 0
    
    @staticmethod
    async def get_menu_categories() -> List[str]:
        categories = await menu_items_collection.distinct("category")
        return categories
    
    # Cafe Info Operations
    @staticmethod
    async def get_cafe_info() -> Optional[CafeInfo]:
        info = await cafe_info_collection.find_one({})
        return CafeInfo(**info) if info else None
    
    @staticmethod
    async def update_cafe_info(update_data: dict) -> Optional[CafeInfo]:
        update_data["updated_at"] = datetime.utcnow()
        # Upsert operation - create if not exists, update if exists
        await cafe_info_collection.update_one(
            {}, 
            {"$set": update_data}, 
            upsert=True
        )
        return await Database.get_cafe_info()
    
    # Events Operations
    @staticmethod
    async def get_events(active_only: bool = False) -> List[Event]:
        query = {"is_active": True} if active_only else {}
        cursor = events_collection.find(query)
        events = await cursor.to_list(1000)
        return [Event(**event) for event in events]
    
    @staticmethod
    async def get_event(event_id: str) -> Optional[Event]:
        event = await events_collection.find_one({"id": event_id})
        return Event(**event) if event else None
    
    @staticmethod
    async def create_event(event_data: dict) -> Event:
        event = Event(**event_data)
        await events_collection.insert_one(event.dict())
        return event
    
    @staticmethod
    async def update_event(event_id: str, update_data: dict) -> Optional[Event]:
        update_data["updated_at"] = datetime.utcnow()
        result = await events_collection.update_one(
            {"id": event_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_event(event_id)
        return None
    
    @staticmethod
    async def delete_event(event_id: str) -> bool:
        result = await events_collection.delete_one({"id": event_id})
        return result.deleted_count > 0
    
    # Orders Operations
    @staticmethod
    async def create_order(order_data: dict) -> Order:
        order = Order(**order_data)
        await orders_collection.insert_one(order.dict())
        return order
    
    @staticmethod
    async def get_orders(limit: int = 50, skip: int = 0) -> List[Order]:
        cursor = orders_collection.find({}).sort("created_at", -1).skip(skip).limit(limit)
        orders = await cursor.to_list(limit)
        return [Order(**order) for order in orders]
    
    @staticmethod
    async def get_order(order_id: str) -> Optional[Order]:
        order = await orders_collection.find_one({"order_id": order_id})
        return Order(**order) if order else None
    
    @staticmethod
    async def update_order_status(order_id: str, status: str) -> Optional[Order]:
        update_data = {"status": status, "updated_at": datetime.utcnow()}
        result = await orders_collection.update_one(
            {"order_id": order_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_order(order_id)
        return None
    
    @staticmethod
    async def get_order_stats() -> dict:
        from datetime import date
        today = date.today()
        
        # Get today's orders
        today_orders = await orders_collection.count_documents({
            "created_at": {
                "$gte": datetime.combine(today, datetime.min.time()),
                "$lt": datetime.combine(today, datetime.max.time())
            }
        })
        
        # Get today's revenue
        pipeline = [
            {
                "$match": {
                    "created_at": {
                        "$gte": datetime.combine(today, datetime.min.time()),
                        "$lt": datetime.combine(today, datetime.max.time())
                    }
                }
            },
            {
                "$group": {
                    "_id": None,
                    "total_revenue": {"$sum": "$total"}
                }
            }
        ]
        revenue_result = await orders_collection.aggregate(pipeline).to_list(1)
        today_revenue = revenue_result[0]["total_revenue"] if revenue_result else 0
        
        # Get menu items count
        menu_count = await menu_items_collection.count_documents({"is_available": True})
        
        # Get reviews count
        reviews_count = await reviews_collection.count_documents({"is_approved": True})
        
        return {
            "total_orders_today": today_orders,
            "revenue_today": today_revenue,
            "total_menu_items": menu_count,
            "total_reviews": reviews_count
        }
    
    # Admin Users Operations
    @staticmethod
    async def get_admin_user(username: str) -> Optional[AdminUser]:
        user = await admin_users_collection.find_one({"username": username})
        return AdminUser(**user) if user else None
    
    @staticmethod
    async def create_admin_user(user_data: dict) -> AdminUser:
        user = AdminUser(**user_data)
        await admin_users_collection.insert_one(user.dict())
        return user
    
    @staticmethod
    async def update_admin_last_login(username: str) -> None:
        await admin_users_collection.update_one(
            {"username": username},
            {"$set": {"last_login": datetime.utcnow()}}
        )
    
    # Reviews Operations
    @staticmethod
    async def get_reviews(approved_only: bool = True, limit: int = 50) -> List[Review]:
        query = {"is_approved": True} if approved_only else {}
        cursor = reviews_collection.find(query).sort("created_at", -1).limit(limit)
        reviews = await cursor.to_list(limit)
        return [Review(**review) for review in reviews]
    
    @staticmethod
    async def create_review(review_data: dict) -> Review:
        review = Review(**review_data)
        await reviews_collection.insert_one(review.dict())
        return review
    
    @staticmethod
    async def update_review_approval(review_id: str, is_approved: bool) -> Optional[Review]:
        result = await reviews_collection.update_one(
            {"id": review_id},
            {"$set": {"is_approved": is_approved}}
        )
        if result.modified_count:
            review = await reviews_collection.find_one({"id": review_id})
            return Review(**review) if review else None
        return None