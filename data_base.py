from pydantic import BaseModel, EmailStr, Field
import aiosqlite as sq, bcrypt, datetime, sqlite3 as sq3

DB_PATH = "Base/Tables.db"
class DataSchema(BaseModel):
    id_user: int
    balance: int
    coin_per_click: int
    coin_per_seconds: int

def items_users():
    try:
        conn = sq3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS Inventory (
            id_items INTEGER PRIMARY KEY,
            id_user INTEGER UNIQUE NOT NULL,
            balance INTEGER DEFAULT 0,
            coin_per_click INTEGER DEFAULT 1,
            coin_per_seconds INTEGER DEFAULT 0 
        )""")
        conn.commit()
    except sq3.Error as error:
        return error
    finally:
        conn.close()

async def save_new_data(data: DataSchema):
    try:
        async with sq.connect(DB_PATH) as conn:
            await conn.execute("""UPDATE Inventory
                SET balance = ?, coin_per_click = ?, coin_per_seconds = ?
                WHERE id_user = ?""",
            (data.balance, data.coin_per_click, data.coin_per_seconds, data.id_user))
            conn.commit()
            return True
    except sq.Error as er:
        return er
    except Exception as er:
        return er

async def create_new_position(data: DataSchema):
    try:
        async with sq.connect(DB_PATH) as conn:
            await conn.execute("INSERT OR IGNORE INTO Inventory(id_user, balance, coin_per_click, coin_per_seconds) VALUES(?,?,?,?)", (data.id_user, data.balance, data.coin_per_click, data.coin_per_seconds))
            await conn.commit()
            return True
    except sq.Error as error:
        return error
    except Exception as er:
        return er

