from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Menu Item Models
class MenuItemCreate(BaseModel):
    name: str
    description: str
    price: int  # in paise/cents
    category: str
    image: str = ""
    is_vegetarian: bool = True
    is_available: bool = True

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[int] = None
    category: Optional[str] = None
    image: Optional[str] = None
    is_vegetarian: Optional[bool] = None
    is_available: Optional[bool] = None

class MenuItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: int
    category: str
    image: str = ""
    is_vegetarian: bool = True
    is_available: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Cafe Information Models
class CafeInfoUpdate(BaseModel):
    name: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    weekday_hours: Optional[str] = None
    weekend_hours: Optional[str] = None
    instagram: Optional[str] = None
    facebook: Optional[str] = None
    twitter: Optional[str] = None

class CafeInfo(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    tagline: str
    description: str
    address: str
    phone: str
    email: str
    weekday_hours: str
    weekend_hours: str
    instagram: str = ""
    facebook: str = ""
    twitter: str = ""
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Event Models
class EventCreate(BaseModel):
    title: str
    description: str
    date: str
    time: str
    image: str = ""
    is_active: bool = True

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    image: Optional[str] = None
    is_active: Optional[bool] = None

class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    date: str
    time: str
    image: str = ""
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Order Models
class OrderItemCreate(BaseModel):
    menu_item_id: str
    quantity: int
    notes: str = ""

class OrderCreate(BaseModel):
    customer_name: str
    customer_phone: str
    customer_email: str = ""
    delivery_address: str
    landmark: str = ""
    special_instructions: str = ""
    payment_method: str = "upi"  # upi or cod
    items: List[OrderItemCreate]

class OrderItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_id: str
    menu_item_id: str
    menu_item_name: str
    quantity: int
    unit_price: int
    notes: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_id: str = Field(default_factory=lambda: f"ORD{str(uuid.uuid4())[:6].upper()}")
    customer_name: str
    customer_phone: str
    customer_email: str = ""
    delivery_address: str
    landmark: str = ""
    special_instructions: str = ""
    payment_method: str = "upi"
    subtotal: int
    delivery_fee: int = 40
    tax: int
    total: int
    status: str = "preparing"  # preparing, out_for_delivery, delivered, cancelled
    items: List[OrderItem] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Admin Models
class AdminLogin(BaseModel):
    username: str
    password: str

class AdminUser(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    name: str
    email: str
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None

# Review Models
class Review(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    customer_name: str
    rating: int
    comment: str
    profile_image: str = ""
    is_approved: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Response Models
class ApiResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    message: str = ""
    errors: List[str] = []

class OrderStats(BaseModel):
    total_orders_today: int
    revenue_today: int
    total_menu_items: int
    total_reviews: int
    orders_change_percent: str = "+12%"
    revenue_change_percent: str = "+8%"