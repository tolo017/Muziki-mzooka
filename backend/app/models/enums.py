import enum

class UserRole(str, enum.Enum):
    BAND = "band"
    FAN = "fan"
    VENUE = "venue"
    ADMIN = "admin"

class SubscriptionType(str, enum.Enum):
    NONE = "none"
    GENRE = "genre"       # Low-cost music genre based subscription
    SITEWIDE = "sitewide" # Low-cost overall sitewide subscription

class BookingStatus(str, enum.Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class TransactionType(str, enum.Enum):
    SUBSCRIPTION = "subscription"
    TICKET = "ticket"
    BOOKING_FEE = "booking_fee"
    WEEKLY_RECURRING = "weekly_recurring"
