from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional
import os
from datetime import datetime
from models import MenuItem, CafeInfo, Event, Order, AdminUser, Review

# Database connection - initialized on first use
_client = None
_db = None

def get_database():
    """Get database instance, initialize if needed"""
    global _client, _db
    if _db is None:
        mongo_url = os.environ['MONGO_URL']
        _client = AsyncIOMotorClient(mongo_url)
        _db = _client[os.environ['DB_NAME']]
    return _db

class Database:
    
    # Menu Items Operations
    @staticmethod
    async def get_menu_items(available_only: bool = True) -> List[MenuItem]:
        db = get_database()
        query = {"is_available": True} if available_only else {}
        cursor = db.menu_items.find(query)
        items = await cursor.to_list(1000)
        return [MenuItem(**item) for item in items]
    
    @staticmethod
    async def get_menu_item(item_id: str) -> Optional[MenuItem]:
        db = get_database()
        item = await db.menu_items.find_one({"id": item_id})
        return MenuItem(**item) if item else None
    
    @staticmethod
    async def create_menu_item(item_data: dict) -> MenuItem:
        db = get_database()
        item = MenuItem(**item_data)
        await db.menu_items.insert_one(item.dict())
        return item
    
    @staticmethod
    async def update_menu_item(item_id: str, update_data: dict) -> Optional[MenuItem]:
        db = get_database()
        update_data["updated_at"] = datetime.utcnow()
        result = await db.menu_items.update_one(
            {"id": item_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_menu_item(item_id)
        return None
    
    @staticmethod
    async def delete_menu_item(item_id: str) -> bool:
        db = get_database()
        result = await db.menu_items.delete_one({"id": item_id})
        return result.deleted_count > 0
    
    @staticmethod
    async def get_menu_categories() -> List[str]:
        db = get_database()
        categories = await db.menu_items.distinct("category")
        return categories
    
    # Cafe Info Operations
    @staticmethod
    async def get_cafe_info() -> Optional[CafeInfo]:
        db = get_database()
        info = await db.cafe_info.find_one({})
        return CafeInfo(**info) if info else None
    
    @staticmethod
    async def update_cafe_info(update_data: dict) -> Optional[CafeInfo]:
        db = get_database()
        update_data["updated_at"] = datetime.utcnow()
        # Upsert operation - create if not exists, update if exists
        await db.cafe_info.update_one(
            {}, 
            {"$set": update_data}, 
            upsert=True
        )
        return await Database.get_cafe_info()
    
    # Events Operations
    @staticmethod
    async def get_events(active_only: bool = False) -> List[Event]:
        db = get_database()
        query = {"is_active": True} if active_only else {}
        cursor = db.events.find(query)
        events = await cursor.to_list(1000)
        return [Event(**event) for event in events]
    
    @staticmethod
    async def get_event(event_id: str) -> Optional[Event]:
        db = get_database()
        event = await db.events.find_one({"id": event_id})
        return Event(**event) if event else None
    
    @staticmethod
    async def create_event(event_data: dict) -> Event:
        db = get_database()
        event = Event(**event_data)
        await db.events.insert_one(event.dict())
        return event
    
    @staticmethod
    async def update_event(event_id: str, update_data: dict) -> Optional[Event]:
        db = get_database()
        update_data["updated_at"] = datetime.utcnow()
        result = await db.events.update_one(
            {"id": event_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_event(event_id)
        return None
    
    @staticmethod
    async def delete_event(event_id: str) -> bool:
        db = get_database()
        result = await db.events.delete_one({"id": event_id})
        return result.deleted_count > 0
    
    # Orders Operations
    @staticmethod
    async def create_order(order_data: dict) -> Order:
        db = get_database()
        order = Order(**order_data)
        await db.orders.insert_one(order.dict())
        return order
    
    @staticmethod
    async def get_orders(limit: int = 50, skip: int = 0) -> List[Order]:
        db = get_database()
        cursor = db.orders.find({}).sort("created_at", -1).skip(skip).limit(limit)
        orders = await cursor.to_list(limit)
        return [Order(**order) for order in orders]
    
    @staticmethod
    async def get_order(order_id: str) -> Optional[Order]:
        db = get_database()
        order = await db.orders.find_one({"order_id": order_id})
        return Order(**order) if order else None
    
    @staticmethod
    async def update_order_status(order_id: str, status: str) -> Optional[Order]:
        db = get_database()
        update_data = {"status": status, "updated_at": datetime.utcnow()}
        result = await db.orders.update_one(
            {"order_id": order_id}, 
            {"$set": update_data}
        )
        if result.modified_count:
            return await Database.get_order(order_id)
        return None
    
    @staticmethod
    async def get_order_stats() -> dict:
        from datetime import date
        db = get_database()
        today = date.today()
        
        # Get today's orders
        today_orders = await db.orders.count_documents({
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
        revenue_result = await db.orders.aggregate(pipeline).to_list(1)
        today_revenue = revenue_result[0]["total_revenue"] if revenue_result else 0
        
        # Get menu items count
        menu_count = await db.menu_items.count_documents({"is_available": True})
        
        # Get reviews count
        reviews_count = await db.reviews.count_documents({"is_approved": True})
        
        return {
            "total_orders_today": today_orders,
            "revenue_today": today_revenue,
            "total_menu_items": menu_count,
            "total_reviews": reviews_count
        }
    
    # Admin Users Operations
    @staticmethod
    async def get_admin_user(username: str) -> Optional[AdminUser]:
        db = get_database()
        user = await db.admin_users.find_one({"username": username})
        return AdminUser(**user) if user else None
    
    @staticmethod
    async def create_admin_user(user_data: dict) -> AdminUser:
        db = get_database()
        user = AdminUser(**user_data)
        await db.admin_users.insert_one(user.dict())
        return user
    
    @staticmethod
    async def update_admin_last_login(username: str) -> None:
        db = get_database()
        await db.admin_users.update_one(
            {"username": username},
            {"$set": {"last_login": datetime.utcnow()}}
        )
    
    # Reviews Operations
    @staticmethod
    async def get_reviews(approved_only: bool = True, limit: int = 50) -> List[Review]:
        db = get_database()
        query = {"is_approved": True} if approved_only else {}
        cursor = db.reviews.find(query).sort("created_at", -1).limit(limit)
        reviews = await cursor.to_list(limit)
        return [Review(**review) for review in reviews]
    
    @staticmethod
    async def create_review(review_data: dict) -> Review:
        db = get_database()
        review = Review(**review_data)
        await db.reviews.insert_one(review.dict())
        return review
    
    @staticmethod
    async def update_review_approval(review_id: str, is_approved: bool) -> Optional[Review]:
        db = get_database()
        result = await db.reviews.update_one(
            {"id": review_id},
            {"$set": {"is_approved": is_approved}}
        )
        if result.modified_count:
            review = await db.reviews.find_one({"id": review_id})
            return Review(**review) if review else None
        return None