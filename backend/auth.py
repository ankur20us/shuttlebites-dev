from datetime import datetime, timedelta
from typing import Optional
import jwt
import bcrypt
import os
from .database import Database
from .models import AdminUser

# JWT Configuration
JWT_SECRET = os.environ.get('ADMIN_JWT_SECRET', 'your-secret-key-change-in-production')
JWT_ALGORITHM = 'HS256'
JWT_EXPIRATION_HOURS = 24

class AuthManager:
    
    @staticmethod
    def hash_password(password: str) -> str:
        """Hash a password using bcrypt"""
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')
    
    @staticmethod
    def verify_password(password: str, hashed: str) -> bool:
        """Verify a password against its hash"""
        return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))
    
    @staticmethod
    def create_jwt_token(user_data: dict) -> str:
        """Create a JWT token for authenticated user"""
        expiration = datetime.utcnow() + timedelta(hours=JWT_EXPIRATION_HOURS)
        payload = {
            'user_id': user_data['id'],
            'username': user_data['username'],
            'exp': expiration,
            'iat': datetime.utcnow()
        }
        return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)
    
    @staticmethod
    def verify_jwt_token(token: str) -> Optional[dict]:
        """Verify and decode a JWT token"""
        try:
            payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
            return payload
        except jwt.ExpiredSignatureError:
            return None
        except jwt.InvalidTokenError:
            return None
    
    @staticmethod
    async def authenticate_admin(username: str, password: str) -> Optional[dict]:
        """Authenticate admin user and return user data if valid"""
        # For demo purposes, use hardcoded credentials
        # In production, this should check against hashed passwords in database
        if username == "admin" and password == "admin123":
            # Update last login
            await Database.update_admin_last_login(username)
            
            return {
                'id': 'admin-1',
                'username': username,
                'name': 'Cafe Admin',
                'email': 'admin@shuttlebites.com'
            }
        
        return None
    
    @staticmethod
    async def get_current_admin(token: str) -> Optional[AdminUser]:
        """Get current admin user from JWT token"""
        payload = AuthManager.verify_jwt_token(token)
        if not payload:
            return None
        
        # For demo purposes, return the admin user
        # In production, fetch from database using payload['user_id']
        if payload['username'] == 'admin':
            return AdminUser(
                id=payload['user_id'],
                username=payload['username'],
                name='Cafe Admin',
                email='admin@shuttlebites.com'
            )
        
        return None