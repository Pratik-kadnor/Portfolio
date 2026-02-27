from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.contact import ContactMessage, ContactMessageCreate
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

def create_contact_router(db: AsyncIOMotorDatabase):
    @router.post("/contact")
    async def submit_contact(contact_input: ContactMessageCreate):
        try:
            contact_message = ContactMessage(**contact_input.dict())
            result = await db.contact_messages.insert_one(contact_message.dict())
            
            return {
                "success": True,
                "messageId": contact_message.id,
                "message": "Thank you for your message! I'll get back to you soon."
            }
        except Exception as e:
            logger.error(f"Error saving contact message: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to submit contact form")
    
    @router.get("/contact/messages")
    async def get_contact_messages():
        try:
            messages = await db.contact_messages.find({}, {"_id": 0}).sort("timestamp", -1).to_list(100)
            return messages
        except Exception as e:
            logger.error(f"Error fetching contact messages: {str(e)}")
            raise HTTPException(status_code=500, detail="Internal server error")
    
    return router
