from fastapi import APIRouter, HTTPException, Depends, Header
from typing import List, Optional
from ..database import Database
from ..models import (
    MenuItem, MenuItemCreate, MenuItemUpdate,
    CafeInfo, CafeInfoUpdate,
    Event, EventCreate, EventUpdate,
    Order, OrderStats, Review,
    AdminLogin, AdminUser, ApiResponse
)
from ..auth import AuthManager

router = APIRouter(prefix="/api/admin", tags=["admin"])

# Dependency to get current admin user
async def get_current_admin(authorization: Optional[str] = Header(None)) -> AdminUser:
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")
    
    try:
        # Extract token from "Bearer <token>"
        token = authorization.split(" ")[1] if authorization.startswith("Bearer ") else authorization
        admin = await AuthManager.get_current_admin(token)
        if not admin:
            raise HTTPException(status_code=401, detail="Invalid or expired token")
        return admin
    except (IndexError, AttributeError):
        raise HTTPException(status_code=401, detail="Invalid authorization format")

# Authentication endpoints
@router.post("/login", response_model=ApiResponse)
async def admin_login(login_data: AdminLogin):
    """Admin login endpoint"""
    admin_data = await AuthManager.authenticate_admin(login_data.username, login_data.password)
    
    if not admin_data:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = AuthManager.create_jwt_token(admin_data)
    
    return ApiResponse(
        success=True,
        data={
            "token": token,
            "user": admin_data
        },
        message="Login successful"
    )

@router.post("/logout", response_model=ApiResponse)
async def admin_logout(current_admin: AdminUser = Depends(get_current_admin)):
    """Admin logout endpoint"""
    return ApiResponse(
        success=True,
        message="Logged out successfully"
    )

@router.get("/profile", response_model=AdminUser)
async def get_admin_profile(current_admin: AdminUser = Depends(get_current_admin)):
    """Get admin profile"""
    return current_admin

# Dashboard endpoints
@router.get("/orders/stats", response_model=OrderStats)
async def get_order_stats(current_admin: AdminUser = Depends(get_current_admin)):
    """Get order statistics for dashboard"""
    stats = await Database.get_order_stats()
    return OrderStats(
        total_orders_today=stats["total_orders_today"],
        revenue_today=stats["revenue_today"],
        total_menu_items=stats["total_menu_items"],
        total_reviews=stats["total_reviews"]
    )

@router.get("/orders", response_model=List[Order])
async def get_all_orders(
    limit: int = 50,
    skip: int = 0,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Get all orders for admin"""
    orders = await Database.get_orders(limit=limit, skip=skip)
    return orders

@router.patch("/orders/{order_id}/status", response_model=ApiResponse)
async def update_order_status(
    order_id: str,
    status: str,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Update order status"""
    valid_statuses = ["preparing", "out_for_delivery", "delivered", "cancelled"]
    if status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")
    
    order = await Database.update_order_status(order_id, status)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return ApiResponse(
        success=True,
        data={"order": order.dict()},
        message="Order status updated successfully"
    )

# Menu management endpoints
@router.get("/menu", response_model=List[MenuItem])
async def get_all_menu_items(current_admin: AdminUser = Depends(get_current_admin)):
    """Get all menu items (including unavailable)"""
    items = await Database.get_menu_items(available_only=False)
    return items

@router.post("/menu", response_model=ApiResponse)
async def create_menu_item(
    item_data: MenuItemCreate,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Create new menu item"""
    try:
        item = await Database.create_menu_item(item_data.dict())
        return ApiResponse(
            success=True,
            data={"item": item.dict()},
            message="Menu item created successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create menu item: {str(e)}")

@router.put("/menu/{item_id}", response_model=ApiResponse)
async def update_menu_item(
    item_id: str,
    item_data: MenuItemUpdate,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Update menu item"""
    # Remove None values from update data
    update_data = {k: v for k, v in item_data.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data provided for update")
    
    item = await Database.update_menu_item(item_id, update_data)
    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    
    return ApiResponse(
        success=True,
        data={"item": item.dict()},
        message="Menu item updated successfully"
    )

@router.delete("/menu/{item_id}", response_model=ApiResponse)
async def delete_menu_item(
    item_id: str,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Delete menu item"""
    success = await Database.delete_menu_item(item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Menu item not found")
    
    return ApiResponse(
        success=True,
        message="Menu item deleted successfully"
    )

@router.patch("/menu/{item_id}/toggle-availability", response_model=ApiResponse)
async def toggle_menu_item_availability(
    item_id: str,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Toggle menu item availability"""
    item = await Database.get_menu_item(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    
    updated_item = await Database.update_menu_item(item_id, {"is_available": not item.is_available})
    
    return ApiResponse(
        success=True,
        data={"item": updated_item.dict()},
        message=f"Menu item {'enabled' if updated_item.is_available else 'disabled'}"
    )

# Cafe settings endpoints
@router.get("/cafe-info", response_model=CafeInfo)
async def get_cafe_info_admin(current_admin: AdminUser = Depends(get_current_admin)):
    """Get cafe information for admin"""
    info = await Database.get_cafe_info()
    if not info:
        raise HTTPException(status_code=404, detail="Cafe information not found")
    return info

@router.put("/cafe-info", response_model=ApiResponse)
async def update_cafe_info(
    info_data: CafeInfoUpdate,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Update cafe information"""
    # Remove None values from update data
    update_data = {k: v for k, v in info_data.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data provided for update")
    
    info = await Database.update_cafe_info(update_data)
    
    return ApiResponse(
        success=True,
        data={"cafe_info": info.dict()},
        message="Cafe information updated successfully"
    )

# Events management endpoints
@router.get("/events", response_model=List[Event])
async def get_all_events(current_admin: AdminUser = Depends(get_current_admin)):
    """Get all events"""
    events = await Database.get_events(active_only=False)
    return events

@router.post("/events", response_model=ApiResponse)
async def create_event(
    event_data: EventCreate,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Create new event"""
    try:
        event = await Database.create_event(event_data.dict())
        return ApiResponse(
            success=True,
            data={"event": event.dict()},
            message="Event created successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create event: {str(e)}")

@router.put("/events/{event_id}", response_model=ApiResponse)
async def update_event(
    event_id: str,
    event_data: EventUpdate,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Update event"""
    # Remove None values from update data
    update_data = {k: v for k, v in event_data.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data provided for update")
    
    event = await Database.update_event(event_id, update_data)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    return ApiResponse(
        success=True,
        data={"event": event.dict()},
        message="Event updated successfully"
    )

@router.delete("/events/{event_id}", response_model=ApiResponse)
async def delete_event(
    event_id: str,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Delete event"""
    success = await Database.delete_event(event_id)
    if not success:
        raise HTTPException(status_code=404, detail="Event not found")
    
    return ApiResponse(
        success=True,
        message="Event deleted successfully"
    )

@router.patch("/events/{event_id}/toggle-status", response_model=ApiResponse)
async def toggle_event_status(
    event_id: str,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Toggle event active status"""
    event = await Database.get_event(event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    updated_event = await Database.update_event(event_id, {"is_active": not event.is_active})
    
    return ApiResponse(
        success=True,
        data={"event": updated_event.dict()},
        message=f"Event {'activated' if updated_event.is_active else 'deactivated'}"
    )

# Reviews management endpoints
@router.get("/reviews", response_model=List[Review])
async def get_all_reviews(current_admin: AdminUser = Depends(get_current_admin)):
    """Get all reviews"""
    reviews = await Database.get_reviews(approved_only=False)
    return reviews

@router.patch("/reviews/{review_id}/approve", response_model=ApiResponse)
async def toggle_review_approval(
    review_id: str,
    is_approved: bool,
    current_admin: AdminUser = Depends(get_current_admin)
):
    """Approve or disapprove review"""
    review = await Database.update_review_approval(review_id, is_approved)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    
    return ApiResponse(
        success=True,
        data={"review": review.dict()},
        message=f"Review {'approved' if is_approved else 'disapproved'}"
    )