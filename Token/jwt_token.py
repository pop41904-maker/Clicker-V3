from .secret import SECRET_KEY, ALGORITHM
from datetime import datetime, timedelta, timezone
import jwt

class TokenSchema():
    def __init__(self, id_user, role):
        self.id_user = id_user,
        self.role = role

def access_token(user: TokenSchema):
    date = str(datetime.now())
    time_live = datetime.now(timezone.utc) + timedelta(minutes=20)
    payload = {
        "id": user.id_user,
        "role": user.role,
        "dac": date,
        "exp": time_live
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    return token

def get_id_user_from_token(token: str):
    try:
        decodetoken = jwt.decode(token, SECRET_KEY, algorithms=ALGORITHM)
        return decodetoken["id"][0][0]
    except jwt.DecodeError:
        return "Uncorrect token"
