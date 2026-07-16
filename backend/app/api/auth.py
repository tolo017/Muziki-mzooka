from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.core import security
from app.core.database import get_db
from app.api.deps import get_current_user
from app.models.models import User, BandProfile, FanProfile, VenueProfile
from app.models.enums import UserRole
from app.schemas.user import UserCreate, UserResponse, Token

router = APIRouter()

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user_in.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The user with this email already exists in the system",
        )

    # Create base user
    hashed_password = security.get_password_hash(user_in.password)
    new_user = User(
        email=user_in.email,
        hashed_password=hashed_password,
        role=user_in.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Create appropriate profile based on role
    try:
        if user_in.role == UserRole.BAND:
            if not user_in.band_profile:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Band profile info is required for band signup"
                )
            profile = BandProfile(
                user_id=new_user.id,
                name=user_in.band_profile.name,
                bio=user_in.band_profile.bio,
                genre=user_in.band_profile.genre,
                booking_rate=user_in.band_profile.booking_rate
            )
            db.add(profile)
        elif user_in.role == UserRole.FAN:
            display_name = user_in.fan_profile.display_name if user_in.fan_profile else new_user.email.split("@")[0]
            profile = FanProfile(
                user_id=new_user.id,
                display_name=display_name
            )
            db.add(profile)
        elif user_in.role == UserRole.VENUE:
            if not user_in.venue_profile:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Venue profile info is required for venue signup"
                )
            profile = VenueProfile(
                user_id=new_user.id,
                name=user_in.venue_profile.name,
                location=user_in.venue_profile.location,
                description=user_in.venue_profile.description,
                venue_type=user_in.venue_profile.venue_type
            )
            db.add(profile)

        db.commit()
        db.refresh(new_user)
    except Exception as e:
        # Fallback to prevent orphaned users without profiles
        db.delete(new_user)
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error creating profile: {str(e)}"
        )

    return new_user

@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Standard OAuth2 form uses 'username' field for email
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email or password"
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user account"
        )

    access_token = security.create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/me", response_model=UserResponse)
def read_user_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/google", response_model=Token)
def google_auth(token: str, db: Session = Depends(get_db)):
    # Placeholder for actual Google Token verification & login/signup flow
    # In a full flow, verify JWT from Google, then retrieve email and register or log in user
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Google OAuth integration is in configuration mode"
    )
