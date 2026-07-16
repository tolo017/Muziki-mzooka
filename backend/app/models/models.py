from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Enum, Float, Table
from sqlalchemy.orm import relationship
from datetime import datetime

from app.core.database import Base
from app.models.enums import UserRole, SubscriptionType, BookingStatus, TransactionType

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(UserRole), nullable=False, default=UserRole.FAN)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships to profiles
    band_profile = relationship("BandProfile", uselist=False, back_populates="user", cascade="all, delete-orphan")
    fan_profile = relationship("FanProfile", uselist=False, back_populates="user", cascade="all, delete-orphan")
    venue_profile = relationship("VenueProfile", uselist=False, back_populates="user", cascade="all, delete-orphan")

class BandProfile(Base):
    __tablename__ = "band_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    name = Column(String, nullable=False, index=True)
    bio = Column(String, nullable=True)
    genre = Column(String, nullable=True, index=True) # Principal genre
    booking_rate = Column(Float, default=0.0)         # Hourly/daily standard booking rate
    avatar_url = Column(String, nullable=True)
    is_live = Column(Boolean, default=False)
    live_stream_url = Column(String, nullable=True)   # HLS or media stream URL

    user = relationship("User", back_populates="band_profile")
    tracks = relationship("Track", back_populates="band", cascade="all, delete-orphan")
    bookings = relationship("Booking", back_populates="band")

class FanProfile(Base):
    __tablename__ = "fan_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    display_name = Column(String, nullable=False)
    subscription_type = Column(Enum(SubscriptionType), default=SubscriptionType.NONE)
    subscription_end_date = Column(DateTime, nullable=True)

    user = relationship("User", back_populates="fan_profile")

class VenueProfile(Base):
    __tablename__ = "venue_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    name = Column(String, nullable=False, index=True)
    location = Column(String, nullable=False)
    description = Column(String, nullable=True)
    venue_type = Column(String, nullable=True) # e.g. club, restaurant, corporate

    user = relationship("User", back_populates="venue_profile")
    bookings = relationship("Booking", back_populates="venue")

class Track(Base):
    __tablename__ = "tracks"

    id = Column(Integer, primary_key=True, index=True)
    band_id = Column(Integer, ForeignKey("band_profiles.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False, index=True)
    duration = Column(Integer, nullable=True) # in seconds
    audio_url = Column(String, nullable=False) # S3 or storage link
    genre = Column(String, nullable=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    band = relationship("BandProfile", back_populates="tracks")

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    band_id = Column(Integer, ForeignKey("band_profiles.id", ondelete="CASCADE"), nullable=False)
    venue_id = Column(Integer, ForeignKey("venue_profiles.id", ondelete="CASCADE"), nullable=False)
    event_name = Column(String, nullable=False)
    description = Column(String, nullable=True)
    event_date = Column(DateTime, nullable=False)
    booking_rate = Column(Float, nullable=False) # agreed payment amount
    status = Column(Enum(BookingStatus), default=BookingStatus.PENDING)
    is_recurring = Column(Boolean, default=False)
    last_fee_paid_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    band = relationship("BandProfile", back_populates="bookings")
    venue = relationship("VenueProfile", back_populates="bookings")
    transactions = relationship("Transaction", back_populates="booking")

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    booking_id = Column(Integer, ForeignKey("bookings.id", ondelete="SET NULL"), nullable=True)
    amount = Column(Float, nullable=False)
    commission = Column(Float, nullable=False) # 11.5% for platform ticket/bookings, etc.
    platform_fee = Column(Float, default=0.0)  # $3 single, $2 recurring weekly flat fees
    transaction_type = Column(Enum(TransactionType), nullable=False)
    stripe_charge_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    booking = relationship("Booking", back_populates="transactions")
