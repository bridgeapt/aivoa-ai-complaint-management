from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

from app.services.ocr_service import extract_text
from app.services.ai_service import analyze_text
from app.database import get_db
from app.models import Complaint


router = APIRouter()


# ---------------------------------------------------------
# AI ANALYZE
# ---------------------------------------------------------

@router.post("/analyze")
async def analyze_complaint(file: UploadFile = File(...)):

    file_bytes = await file.read()

    text = extract_text(file_bytes)

    result = analyze_text(text)

    result["filename"] = file.filename

    return result


# ---------------------------------------------------------
# SAVE COMPLAINT
# ---------------------------------------------------------

@router.post("/complaints")
def save_complaint(
    complaint: dict,
    db: Session = Depends(get_db)
):

    new_complaint = Complaint(
        source=complaint.get("source"),
        customer=complaint.get("customer"),
        product=complaint.get("product"),
        strength=complaint.get("strength"),
        batch=complaint.get("batch"),

        manufacturing_date=complaint.get(
            "manufacturing_date"
        ),

        expiry_date=complaint.get(
            "expiry_date"
        ),

        quantity=complaint.get(
            "quantity"
        ),

        complaint_type=complaint.get(
            "type"
        ),

        complaint_date=complaint.get(
            "date"
        ),

        description=complaint.get(
            "description"
        ),

        severity=complaint.get(
            "severity"
        ),

        priority=complaint.get(
            "priority"
        ),

        risk=complaint.get(
            "risk"
        ),

        root_cause=complaint.get(
            "root_cause"
        ),

        capa=complaint.get(
            "capa"
        ),
    )

    db.add(new_complaint)

    db.commit()

    db.refresh(new_complaint)

    return {
        "message": "Complaint saved successfully",
        "complaint_id": new_complaint.id
    }

# ---------------------------------------------------------
# GET ALL SAVED COMPLAINTS
# ---------------------------------------------------------

@router.get("/complaints")
def get_complaints(
    db: Session = Depends(get_db)
):

    complaints = (
        db.query(Complaint)
        .order_by(Complaint.id.desc())
        .all()
    )

    return [
        {
            "id": complaint.id,
            "source": complaint.source,
            "customer": complaint.customer,
            "product": complaint.product,
            "strength": complaint.strength,
            "batch": complaint.batch,
            "manufacturing_date": complaint.manufacturing_date,
            "expiry_date": complaint.expiry_date,
            "quantity": complaint.quantity,
            "complaint_type": complaint.complaint_type,
            "complaint_date": complaint.complaint_date,
            "description": complaint.description,
            "severity": complaint.severity,
            "priority": complaint.priority,
            "risk": complaint.risk,
            "root_cause": complaint.root_cause,
            "capa": complaint.capa,
        }
        for complaint in complaints
    ]