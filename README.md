\# AIVOA — AI-Powered Complaint Management System



\## Overview



AIVOA is an AI-powered complaint management prototype designed to help organizations process customer complaint documents, extract important information, assess complaint risk, and manage complaint records from a unified interface.



\## Core Workflow



Complaint Document → Document Extraction → AI Analysis → Severity / Priority / Risk Assessment → Save Complaint → Complaint Management → AI Copilot



\## Key Features



\### AI Complaint Intake

\- Upload PDF, DOCX, TXT, or EML complaint documents.

\- Browse and select complaint documents directly from the application.



\### Document Extraction

\- Extract complaint information from uploaded documents.

\- PDF text extraction is handled using PyMuPDF.



\### AI Complaint Analysis



The system extracts:



\- Customer

\- Product

\- Product strength

\- Batch / Lot number

\- Complaint type

\- Severity

\- Priority

\- Risk

\- Description



\### Complaint Management



\- Save analyzed complaints.

\- Retrieve saved complaints.

\- View complaint information in a structured interface.



\### AI Copilot



Provides assistance for:



\- Complaint investigation

\- Risk assessment

\- Priority assessment

\- Batch investigation

\- Root-cause investigation

\- CAPA recommendations



\## Technology Stack



\### Frontend

\- React

\- React Router

\- JavaScript

\- HTML

\- CSS



\### Backend

\- Python

\- FastAPI

\- Uvicorn

\- PyMuPDF

\- REST APIs



\## Backend APIs



\### Analyze Complaint



`POST /api/analyze`



Receives an uploaded complaint document and returns analyzed complaint information.



\### Get Complaints



`GET /api/complaints`



Retrieves saved complaint records.



\### Save Complaint



`POST /api/complaints`



Stores an analyzed complaint.



\## Project Structure



```text

aivoa-ai-product-engineer/

├── backend/

├── frontend/

├── README.md

├── package.json

└── package-lock.json

