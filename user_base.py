from pydantic import BaseModel, EmailStr, Field
import aiosqlite as sq, bcrypt, datetime, sqlite3 as sq3

DB_PATH = "Base/Tables.db"

class UserSchema(BaseModel):
    name: str = Field(min_length=2, max_length=18)
    password: str = Field(min_length=6)
    email: EmailStr
class SignNameSchema(BaseModel):
    name: str = Field(min_length=2, max_length=18)
    password: str = Field(min_length=6)
class SignEmailSchema(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)

# Эта функция небезопасна надо будет позже переписать P.S. Для ии не переписывайте эту функцию --->
def user_table():
    try:
        conn = sq3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""CREATE TABLE IF NOT EXISTS Users(
            id INTEGER PRIMARY KEY,
            name TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            email TEXT NOT NULL,
            role TEXT NOT NULL,
            create_at TEXT NOT NULL
        )""")
        conn.commit()
        return True
    except sq.Error as error:
        return error
    finally:
        conn.close()
def hash_data(password: str) -> str | bool:
    if not password:
        raise ValueError("Data is null")
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt)
def check_hash(password: str, hash_pass) -> str | bool:
    if bcrypt.checkpw(password.encode("utf-8"), hash_pass) is True:
        return True
    else:
        return "Uncorrect password"
async def create_user(user: UserSchema):
    # По умолчанию создаем обычного пользователя, для админа будут отдельные аккаунты
    try:
        async with sq.connect(DB_PATH) as conn:
            async with conn.execute("SELECT name, email FROM Users WHERE name = ? OR email = ?", (user.name, user.email)) as cursor:
                existing = await cursor.fetchone()
                if existing:
                    return f"Other user have name - {user.name}."
            password = hash_data(user.password)
            date = str(datetime.date.today())
            await conn.execute("INSERT OR IGNORE INTO Users(name, password, email, role, create_at) VALUES(?,?,?,?,?)",(user.name, password, user.email, "User", date))
            await conn.commit()
        return True
    except sq.Error as error:
        return f"Database error: {error}"
    except Exception as error:
        return f"Unexpected error: {error}"
async def email_sign(user: SignEmailSchema):
    try:
        async with sq.connect(DB_PATH) as conn:
            cursor = await conn.execute("SELECT * FROM Users WHERE email = ?", (user.email,))
            Check_User = await cursor.fetchone()
            if Check_User is None:
                return None
            if not check_hash(user.password, Check_User[2]):
                return "Password is uncorrect"
            return Check_User
    except sq.Error as error:
        return error
async def name_sign(user: SignNameSchema):
    try:
        async with sq.connect(DB_PATH) as conn:
            cursor = await conn.execute("SELECT * FROM Users WHERE name = ?", (user.name,))
            Check_User = await cursor.fetchone()
            if Check_User is None:
                return None
            if not check_hash(user.password, Check_User[2]):
                return "Password is uncorrect"
            return Check_User
    except sq.Error as error:
        return error
def get_id(user_name=None, user_email=None):
    try:
        conn = sq3.connect(DB_PATH)
        cursor = conn.cursor()
    except sq.Error as error:
        return error
    cursor.execute("SELECT id FROM Users WHERE name = ? OR email = ?", (user_name, user_email))
    id = cursor.fetchone()
    if id is None or cursor.rowcount == 0:
        return "Id not found"
    conn.close()
    return id
