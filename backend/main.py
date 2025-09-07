from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from datetime import datetime
import io, csv

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: list[Message]

class ChatReply(BaseModel):
    message: str

@app.post("/chat/complete", response_model=ChatReply)
def chat_complete(body: ChatRequest):
    # mock simple
    return {"message": "Acknowledged. I can prepare CSV test cases and attachments."}

@app.get("/testcases/export.csv")
def export_csv():
    # dataset mock compatible con Notion
    headers = ["ID","Title","Description","Creation date","Module","Passed","Priority","Expected result","Status","Steps","Attachments"]
    rows = [
        ["CP-1","Verify Login Functionality","Check basic login flow","13 August 2025","Auth-Login","YES","High","User is authenticated","Completed","1) Open | 2) Enter credentials | 3) Submit",""]
    ]
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(headers)
    writer.writerows(rows)
    data = u"\ufeff" + buf.getvalue()
    return StreamingResponse(io.BytesIO(data.encode("utf-8")), media_type="text/csv; charset=utf-8",
                             headers={"Content-Disposition": "attachment; filename=testcases.csv"})

@app.post("/attachments/upload")
async def upload_attachment(file: UploadFile = File(...)):
    # Guardado mock en memoria; responde metadatos
    return {"id": 1, "filename": file.filename, "mime": file.content_type, "size": 0, "url": f"/attachments/1"}
