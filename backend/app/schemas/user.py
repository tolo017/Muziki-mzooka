from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

from app.models.enums import UserRole, SubscriptionType

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: Optional[int] = None

# User profile schemas
class BandProfileBase(BaseModel):
    name: str
    bio: Optional[str] = None
    genre: Optional[str] = None
    booking_rate: Optional[float] = 0.0

class BandProfileCreate(BandProfileBase):
    pass

class BandProfileResponse(BandProfileBase):
    id: int
    user_id: int
    is_live: bool
    live_stream_url: Optional[str] = None
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True

class FanProfileBase(BaseModel):
    display_name: str

class FanProfileCreate(FanProfileBase):
    pass

class FanProfileResponse(FanProfileBase):
    id: int
    user_id: int
    subscription_type: SubscriptionType
    subscription_end_date: Optional[datetime] = None

    class Config:
        from_attributes = True

class VenueProfileBase(BaseModel):
    name: str
    location: str
    description: Optional[str] = None
    venue_type: Optional[str] = None

class VenueProfileCreate(VenueProfileBase):
    pass

class VenueProfileResponse(VenueProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# User Sign Up / Login Schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    role: UserRole

    # Profile sub-objects based on role
    band_profile: Optional[BandProfileCreate] = None
    fan_profile: Optional[FanProfileCreate] = None
    venue_profile: Optional[VenueProfileCreate] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    role: UserRole
    created_at: datetime

    band_profile: Optional[BandProfileResponse] = None
    fan_profile: Optional[FanProfileResponse] = None
    venue_profile: Optional[VenueProfileResponse] = None

    class Config:
        from_attributes = True
