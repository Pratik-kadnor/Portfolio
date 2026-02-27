from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

def create_portfolio_router(db: AsyncIOMotorDatabase):
    @router.get("/portfolio")
    async def get_portfolio():
        try:
            portfolio = await db.portfolio_data.find_one({}, {"_id": 0})
            if not portfolio:
                raise HTTPException(status_code=404, detail="Portfolio data not found")
            return portfolio
        except Exception as e:
            logger.error(f"Error fetching portfolio: {str(e)}")
            raise HTTPException(status_code=500, detail="Internal server error")
    
    return router
