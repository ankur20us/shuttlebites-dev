# ShuttleBites API Contracts & Integration Plan

## Overview
This document outlines the API contracts, data models, and integration plan for connecting the ShuttleBites frontend with the backend database, replacing mock data with real functionality.

## Database Models

### 1. Menu Items Model
```python
class MenuItem:
    id: int (auto-increment)
    name: str
    description: str
    price: int (in paise/cents)
    category: str (Beverages, Food, Pastries)
    image: str (URL)
    is_vegetarian: bool
    is_available: bool
    created_at: datetime
    updated_at: datetime
```

### 2. Cafe Information Model
```python
class CafeInfo:
    id: int (auto-increment)
    name: str
    tagline: str
    description: str
    address: str
    phone: str
    email: str
    weekday_hours: str
    weekend_hours: str
    instagram: str
    facebook: str
    twitter: str
    updated_at: datetime
```

### 3. Events Model
```python
class Event:
    id: int (auto-increment)
    title: str
    description: str
    date: str (YYYY-MM-DD)
    time: str
    image: str (URL)
    is_active: bool
    created_at: datetime
    updated_at: datetime
```

### 4. Orders Model
```python
class Order:
    id: int (auto-increment)
    order_id: str (unique identifier like ORD001)
    customer_name: str
    customer_phone: str
    customer_email: str
    delivery_address: str
    landmark: str
    special_instructions: str
    payment_method: str (upi, cod)
    subtotal: int
    delivery_fee: int
    tax: int
    total: int
    status: str (preparing, out_for_delivery, delivered, cancelled)
    created_at: datetime
    updated_at: datetime
```

### 5. Order Items Model
```python
class OrderItem:
    id: int (auto-increment)
    order_id: int (foreign key to Order)
    menu_item_id: int (foreign key to MenuItem)
    quantity: int
    unit_price: int
    notes: str
    created_at: datetime
```

### 6. Admin Users Model
```python
class AdminUser:
    id: int (auto-increment)
    username: str (unique)
    password_hash: str
    name: str
    email: str
    is_active: bool
    created_at: datetime
    last_login: datetime
```

### 7. Reviews Model (for display/management)
```python
class Review:
    id: int (auto-increment)
    customer_name: str
    rating: int (1-5)
    comment: str
    profile_image: str (URL)
    is_approved: bool
    created_at: datetime
```

## API Endpoints

### Public API Endpoints

#### Menu Management
- `GET /api/menu` - Get all available menu items
- `GET /api/menu/{id}` - Get specific menu item
- `GET /api/menu/categories` - Get menu categories

#### Cafe Information
- `GET /api/cafe-info` - Get cafe information
- `GET /api/events` - Get active events
- `GET /api/reviews` - Get approved reviews

#### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/{order_id}` - Get order status (for tracking)

### Admin API Endpoints

#### Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/profile` - Get admin profile

#### Menu Management
- `GET /api/admin/menu` - Get all menu items (including unavailable)
- `POST /api/admin/menu` - Create new menu item
- `PUT /api/admin/menu/{id}` - Update menu item
- `DELETE /api/admin/menu/{id}` - Delete menu item
- `PATCH /api/admin/menu/{id}/toggle-availability` - Toggle availability

#### Cafe Settings
- `GET /api/admin/cafe-info` - Get cafe information
- `PUT /api/admin/cafe-info` - Update cafe information

#### Event Management
- `GET /api/admin/events` - Get all events
- `POST /api/admin/events` - Create new event
- `PUT /api/admin/events/{id}` - Update event
- `DELETE /api/admin/events/{id}` - Delete event
- `PATCH /api/admin/events/{id}/toggle-status` - Toggle active status

#### Order Management
- `GET /api/admin/orders` - Get all orders (with pagination)
- `GET /api/admin/orders/stats` - Get order statistics
- `PATCH /api/admin/orders/{id}/status` - Update order status

#### Review Management
- `GET /api/admin/reviews` - Get all reviews
- `PATCH /api/admin/reviews/{id}/approve` - Approve/disapprove review

## Frontend Integration Points

### Current Mock Data to Replace

#### In `mock.js`:
1. **mockMenuItems** → Replace with API calls to `/api/menu`
2. **mockReviews** → Replace with API calls to `/api/reviews`
3. **mockGalleryImages** → Keep as static (or add admin management later)
4. **mockEvents** → Replace with API calls to `/api/events`
5. **mockCafeInfo** → Replace with API calls to `/api/cafe-info`
6. **mockCart** → Keep in localStorage/context (ephemeral data)
7. **mockUpiDetails** → Keep as configuration

### Frontend Components Requiring API Integration

#### Public Components:
1. **HomePage.js**
   - Featured menu items: `GET /api/menu?featured=true`
   - Latest reviews: `GET /api/reviews?limit=2`
   - Upcoming events: `GET /api/events?active=true`

2. **MenuPage.js**
   - Menu items: `GET /api/menu`
   - Categories: `GET /api/menu/categories`

3. **AboutPage.js**
   - Cafe info: `GET /api/cafe-info`

4. **ContactPage.js**
   - Cafe info: `GET /api/cafe-info`
   - Contact form: `POST /api/contact` (to be added)

5. **CheckoutPage.js**
   - Place order: `POST /api/orders`

#### Admin Components:
1. **AdminDashboard.js**
   - Statistics: `GET /api/admin/orders/stats`
   - Recent orders: `GET /api/admin/orders?limit=5`

2. **AdminMenuManagement.js**
   - Menu items: `GET /api/admin/menu`
   - Add item: `POST /api/admin/menu`
   - Update item: `PUT /api/admin/menu/{id}`
   - Delete item: `DELETE /api/admin/menu/{id}`

3. **AdminSettings.js**
   - Cafe info: `GET /api/admin/cafe-info`
   - Update cafe info: `PUT /api/admin/cafe-info`
   - Events: `GET /api/admin/events`
   - Event operations: `POST/PUT/DELETE /api/admin/events`

## Authentication & Security

### Admin Authentication
- JWT-based authentication
- Session management with refresh tokens
- Password hashing with bcrypt
- Protected routes middleware

### API Security
- CORS configuration
- Input validation and sanitization
- Rate limiting for public endpoints
- Admin-only endpoints protection

## Data Migration Plan

### Initial Data Setup
1. Create admin user with credentials from mock
2. Import mock menu items into database
3. Import mock cafe information
4. Import mock events
5. Import mock reviews

### Environment Variables Required
```
DB_NAME=shuttlebites
ADMIN_JWT_SECRET=your-jwt-secret-here
ADMIN_PASSWORD_SALT=your-salt-here
```

## Implementation Priority

### Phase 1: Core Backend Setup
1. Database models and migrations
2. Basic CRUD endpoints for menu items
3. Cafe information endpoints
4. Admin authentication

### Phase 2: Frontend Integration
1. Replace mock data with API calls
2. Error handling and loading states
3. Admin panel functionality
4. Form validations

### Phase 3: Advanced Features
1. Order management system
2. Dashboard statistics
3. Review management
4. Advanced admin features

## Error Handling

### API Response Format
```json
{
  "success": boolean,
  "data": object/array,
  "message": string,
  "errors": array (validation errors)
}
```

### HTTP Status Codes
- 200: Success
- 201: Created
- 400: Bad Request (validation errors)
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## Testing Strategy

### Backend Testing
- Unit tests for models and utilities
- Integration tests for API endpoints
- Admin authentication tests

### Frontend Integration Testing
- API integration tests
- Admin workflow tests
- Order placement tests
- Error handling tests

This contract ensures seamless integration between the existing frontend and the new backend, maintaining all current functionality while adding persistent data storage and real admin management capabilities.