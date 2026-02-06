from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.schemas import UploadResponse, ContractAnalysis
from app.services.nlp_service import analyze_document
import shutil
import os

router = APIRouter()

@router.post("/upload", response_model=UploadResponse)
async def upload_contract(file: UploadFile = File(...)):
    try:
        # Save temp file
        temp_dir = "temp_uploads"
        os.makedirs(temp_dir, exist_ok=True)
        file_path = os.path.join(temp_dir, file.filename)
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Read text (Mock PDF extraction by just reading plain text or assuming text file for now)
        # In prod: Use PyPDF2 or similar
        content = ""
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
        except:
            content = "Mock content: Failed to read binary file. Assuming this is a standard agreement with Liability and Termination clauses.\n\nSection 1: Termination. Either party may terminate this agreement without cause upon immediate notice.\n\nSection 2: Liability. The Service Provider shall be liable for all damages, unlimited in scope and amount."

        analysis = analyze_document(content, file.filename)
        
        return UploadResponse(
            filename=file.filename,
            status="success",
            analysis=analysis
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/dashboard/recent")
async def get_recent_contracts():
    return [
        {
            "id": "1",
            "name": "Vendor Agreement - ABC Corp",
            "date": "2023-10-24",
            "risk": "High",
            "score": 85
        },
        {
            "id": "2",
            "name": "Service Level Agreement",
            "date": "2023-10-20",
            "risk": "Medium",
            "score": 55
        }
    ]
