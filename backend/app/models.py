from sqlalchemy import Column, Integer, String, Text
from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    source = Column(String)
    customer = Column(String)
    product = Column(String)
    strength = Column(String)
    batch = Column(String)

    manufacturing_date = Column(String)
    expiry_date = Column(String)

    quantity = Column(String)

    complaint_type = Column(String)
    complaint_date = Column(String)

    description = Column(Text)

    severity = Column(String)
    priority = Column(String)

    risk = Column(String)

    root_cause = Column(Text)
    capa = Column(Text)