from pydantic import BaseModel, EmailStr, Field
import aiosqlite as sq, bcrypt, datetime, sqlite3 as sq3

DB_PATH = "Base/Tables.db"

def items_users():
    try:
        conn = sq3.connect(DB_PATH)
        cursor = conn.cursor()
    except sq3.Error as error:
        return error
    cursor.execute("""CREATE TABLE IF NOT EXISTS Inventory(
        id_items INTEGER PRIMARY KEY,
        id_user INTEGER NOT NULL,
        balance INTEGER DEFAULT 0,
        coin_per_click INTEGER DEFAULT 1,
        coin_per_seconds INTEGER DEFAILT 0
    )""")
    conn.cursor()
    conn.close()

async def get_balance(user_id):
    try:
        async with sq.connect(DB_PATH) as conn:
            cursor = await conn.execute("SELECT balance FROM Inventory WHERE id_user = ?", (user_id,))
            if cursor.rowcount == 0:
                return "User with that id is't found"
            return await cursor.fetchone()
    except sq.Error as error:
        return "Error Base"