from typing import Literal
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID as PG_UUID, JSONB, insert
from sqlalchemy.orm import Mapped, mapped_column, Session
from app.database import Base, get_db
from app.models import User
from app.dependencies import get_current_user
import json

class TrainingState(Base):
    __tablename__ = "training_states"
    user_id: Mapped[UUID] = mapped_column(PG_UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    activity: Mapped[str] = mapped_column(String(20), primary_key=True)
    data: Mapped[dict] = mapped_column(JSONB, nullable=False)

Activity = Literal["kim", "leitner", "blurting"]
router = APIRouter(prefix="/api/progress", tags=["Progress"])

class StateInput(BaseModel):
    data: dict

@router.get("")
def get_progress(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    from sqlalchemy import select
    rows = db.scalars(select(TrainingState).where(TrainingState.user_id == user.id)).all()
    return {row.activity: row.data for row in rows}

@router.put("/{activity}")
def save_progress(activity: Activity, body: StateInput, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    required = {"kim": ["sessions"], "leitner": ["decks", "cards", "history"], "blurting": ["topics", "sessions"]}[activity]
    if any(not isinstance(body.data.get(key), list) for key in required):
        raise HTTPException(422, "Invalid activity data")
    if len(json.dumps(body.data).encode()) > 2_000_000:
        raise HTTPException(413, "Training data exceeds 2 MB")
    stmt = insert(TrainingState).values(user_id=user.id, activity=activity, data=body.data)
    db.execute(stmt.on_conflict_do_update(index_elements=[TrainingState.user_id, TrainingState.activity], set_={"data": stmt.excluded.data}))
    db.commit()
    return {"saved": True}
