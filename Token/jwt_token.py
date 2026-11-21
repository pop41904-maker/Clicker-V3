from .secret import SECRET_KEY, ALGORITHM
from datetime import datetime, timedelta, timezone
import jwt

class TokenSchema():
    def __init__(self, id_user, role):
        self.id_user = id_user,
        self.role = role

# По хорошему поменять на id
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