from fastapi import APIRouter, HTTPException
from typing import List
from ..database import Database
from ..models import MenuItem, CafeInfo, Event, Review, Order, OrderCreate, ApiResponse

router = APIRouter(prefix="/api", tags=["public"])

# Menu endpoints
@router.get("/menu", response_model=List[MenuItem])
async def get_menu_items(featured: bool = False):
    """Get all available menu items"""
    items = await Database.get_menu_items(available_only=True)
    
    if featured:
        # Return first 3 items for featured section
        return items[:3]
    
    return items

@router.get("/menu/{item_id}", response_model=MenuItem)
async def get_menu_item(item_id: str):
    """Get specific menu item"""
    item = await Database.get_menu_item(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return item

@router.get("/menu/categories", response_model=List[str])
async def get_menu_categories():
    """Get all menu categories"""
    categories = await Database.get_menu_categories()
    return categories

# Cafe information endpoints
@router.get("/cafe-info", response_model=CafeInfo)
async def get_cafe_info():
    """Get cafe information"""
    info = await Database.get_cafe_info()
    if not info:
        raise HTTPException(status_code=404, detail="Cafe information not found")
    return info

# Events endpoints
@router.get("/events", response_model=List[Event])
async def get_events():
    """Get active events"""
    events = await Database.get_events(active_only=True)
    return events

# Reviews endpoints
@router.get("/reviews", response_model=List[Review])
async def get_reviews(limit: int = 50):
    """Get approved reviews"""
    reviews = await Database.get_reviews(approved_only=True, limit=limit)
    return reviews

# Orders endpoints
@router.post("/orders", response_model=ApiResponse)
async def create_order(order_data: OrderCreate):
    """Create a new order"""
    try:
        # Calculate order totals
        subtotal = 0
        order_items = []
        
        for item_data in order_data.items:
            menu_item = await Database.get_menu_item(item_data.menu_item_id)
            if not menu_item:
                raise HTTPException(status_code=404, detail=f"Menu item {item_data.menu_item_id} not found")
            
            if not menu_item.is_available:
                raise HTTPException(status_code=400, detail=f"{menu_item.name} is currently unavailable")
            
            item_total = menu_item.price * item_data.quantity
            subtotal += item_total
            
            order_items.append({
                "menu_item_id": item_data.menu_item_id,
                "menu_item_name": menu_item.name,
                "quantity": item_data.quantity,
                "unit_price": menu_item.price,
                "notes": item_data.notes
            })
        
        delivery_fee = 40  # Fixed delivery fee
        tax = int(subtotal * 0.05)  # 5% tax
        total = subtotal + delivery_fee + tax
        
        # Create order
        order_dict = order_data.dict()
        order_dict.update({
            "subtotal": subtotal,
            "delivery_fee": delivery_fee,
            "tax": tax,
            "total": total,
            "items": order_items
        })
        
        order = await Database.create_order(order_dict)
        
        return ApiResponse(
            success=True,
            data={"order_id": order.order_id, "total": order.total},
            message="Order placed successfully"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create order: {str(e)}")

@router.get("/orders/{order_id}", response_model=Order)
async def get_order_status(order_id: str):
    """Get order status for tracking"""
    order = await Database.get_order(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order