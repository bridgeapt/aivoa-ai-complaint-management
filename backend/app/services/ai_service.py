import re
from datetime import datetime


# All labels that can appear in the complaint document.
FIELD_LABELS = [
    "Complaint Source",
    "Customer Name",
    "Product Name",
    "Product Strength / Grade",
    "Batch / Lot Number",
    "Manufacturing Date",
    "Expiry Date",
    "Quantity Affected",
    "Complaint Type",
    "Complaint Date",
    "Detailed Complaint Description",
    "Complaint Description",
    "Initial Severity",
    "Priority",
    "Root Cause",
    "CAPA",

    # Section headings — these must NOT become field values
    "Origin & Customer Details",
    "Product & Batch Identification",
    "Complaint Details",
    "Analysis",
    "Corrective Action",
]


def extract_field(text, label):
    """
    Extract the text between an exact field label and the next
    known field label.

    Works even when the PDF extractor removes line breaks.
    """

    other_labels = [
        x for x in FIELD_LABELS
        if x.lower() != label.lower()
    ]

    next_labels = "|".join(
        re.escape(x) for x in other_labels
    )

    pattern = rf"""
        (?<![A-Za-z])
        {re.escape(label)}
        \s*[:\-]?\s*
        (.*?)
        (?=
            \s+(?:{next_labels})\b
            |$
        )
    """

    match = re.search(
        pattern,
        text,
        re.IGNORECASE | re.DOTALL | re.VERBOSE
    )

    if match:
        value = match.group(1).strip()

        # Clean excessive whitespace
        value = re.sub(r"\s+", " ", value)

        return value.strip(" :-")

    return ""


def normalize_date(value):
    if not value:
        return ""

    value = value.strip()

    formats = [
        "%d-%b-%Y",
        "%d-%B-%Y",
        "%d/%m/%Y",
        "%d-%m-%Y",
        "%Y-%m-%d",
        "%d.%m.%Y",
    ]

    for fmt in formats:
        try:
            return datetime.strptime(
                value,
                fmt
            ).strftime("%Y-%m-%d")

        except ValueError:
            pass

    return ""


def analyze_text(text):

    # ---------------------------------------------------------
    # Complaint Source
    # ---------------------------------------------------------

    source = extract_field(
        text,
        "Complaint Source"
    )

    if not source:
        source = "Unknown"


    # ---------------------------------------------------------
    # Customer
    # ---------------------------------------------------------

    customer = extract_field(
        text,
        "Customer Name"
    )

    if not customer:
        customer = "Unknown"


    # ---------------------------------------------------------
    # Product
    # ---------------------------------------------------------

    product = extract_field(
        text,
        "Product Name"
    )

    if not product:
        product = "Unknown"


    # ---------------------------------------------------------
    # Product Strength / Grade
    # ---------------------------------------------------------

    strength = extract_field(
        text,
        "Product Strength / Grade"
    )


    # ---------------------------------------------------------
    # Batch / Lot
    # ---------------------------------------------------------

    batch = extract_field(
        text,
        "Batch / Lot Number"
    )

    if not batch:
        batch = "Unknown"


    # ---------------------------------------------------------
    # Manufacturing Date
    # ---------------------------------------------------------

    manufacturing_date_raw = extract_field(
        text,
        "Manufacturing Date"
    )

    manufacturing_date = normalize_date(
        manufacturing_date_raw
    )


    # ---------------------------------------------------------
    # Expiry Date
    # ---------------------------------------------------------

    expiry_date_raw = extract_field(
        text,
        "Expiry Date"
    )

    expiry_date = normalize_date(
        expiry_date_raw
    )


    # ---------------------------------------------------------
    # Quantity
    # ---------------------------------------------------------

    quantity = extract_field(
        text,
        "Quantity Affected"
    )


    # ---------------------------------------------------------
    # Complaint Type
    # ---------------------------------------------------------

    complaint_type = extract_field(
        text,
        "Complaint Type"
    )

    if not complaint_type:
        complaint_type = "Product Quality Complaint"


    # ---------------------------------------------------------
    # Complaint Date
    # ---------------------------------------------------------

    complaint_date_raw = extract_field(
        text,
        "Complaint Date"
    )

    complaint_date = normalize_date(
        complaint_date_raw
    )


    # ---------------------------------------------------------
    # Complaint Description
    # ---------------------------------------------------------

    description = extract_field(
        text,
        "Detailed Complaint Description"
    )

    if not description:
        description = extract_field(
            text,
            "Complaint Description"
        )

    if not description:
        description = text[:500].strip()


    # ---------------------------------------------------------
    # Severity
    # ---------------------------------------------------------

    severity = extract_field(
        text,
        "Initial Severity"
    )

    severity = severity.capitalize() if severity else "Medium"


    # ---------------------------------------------------------
    # Priority
    # ---------------------------------------------------------

    priority = extract_field(
        text,
        "Priority"
    )

    priority = priority.capitalize() if priority else severity


    # ---------------------------------------------------------
    # Risk
    # ---------------------------------------------------------

    risk = "Medium"

    text_lower = text.lower()

    high_risk_words = [
        "broken",
        "damaged",
        "expired",
        "contamination",
        "contaminated",
        "adverse reaction",
        "serious adverse",
        "wrong medication",
        "wrong product",
    ]

    if any(
        word in text_lower
        for word in high_risk_words
    ):
        risk = "High"

    elif severity.lower() == "high":
        risk = "High"


    # ---------------------------------------------------------
    # Root Cause
    # ---------------------------------------------------------

    root_cause = extract_field(
        text,
        "Root Cause"
    )

    if not root_cause:
        root_cause = "Quality issue detected"


    # ---------------------------------------------------------
    # CAPA
    # ---------------------------------------------------------

    capa = extract_field(
        text,
        "CAPA"
    )

    if not capa:
        capa = (
            "Perform quality inspection "
            "and corrective action."
        )


    # ---------------------------------------------------------
    # Return structured response
    # ---------------------------------------------------------

    return {
        "source": source,
        "customer": customer,
        "product": product,
        "strength": strength,
        "batch": batch,

        "manufacturing_date": manufacturing_date,
        "expiry_date": expiry_date,

        "quantity": quantity,

        "type": complaint_type,
        "date": complaint_date,

        "description": description,

        "severity": severity,
        "priority": priority,

        "risk": risk,

        "summary": text[:500],

        "root_cause": root_cause,
        "capa": capa,
    }