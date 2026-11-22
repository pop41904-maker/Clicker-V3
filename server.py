from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from user_base import user_table, UserSchema, SignEmailSchema, SignNameSchema, create_user, email_sign, name_sign, get_id
from data_base import items_users
from Token.jwt_token import access_token, get_id_user_from_token, TokenSchema

app = FastAPI()
items_users()
user_table()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# All Autho code
@app.post("/users", tags=["Create Data"], status_code=201)
async def register(user: UserSchema):
    try:
        result = await create_user(user)
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
    if result is not True:
        raise HTTPException(status_code=400, detail=str(result))

    token = access_token(TokenSchema(get_id(user_name=user.name), "User"))
    return {"user status": True, "token_access": token}
@app.post("/users/email", tags=["Sign In"])
async def sign_in_for_email(user: SignEmailSchema):
    try:
        server_answer = await email_sign(user)
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
    if server_answer == "Password is incorrect":
        raise HTTPException(status_code=401, detail=server_answer)
    if server_answer is None:
        raise HTTPException(status_code=404, detail="User is not found")

    id_user = get_id(user_email=user.email)
    token = access_token(TokenSchema(id_user, "User"))
    return {
        "user":{
            "id": server_answer[0],
            "name": server_answer[1],
            "email": server_answer[3],
            "role": server_answer[4],
            "create at": server_answer[5] },
        "Access_token": token}
@app.post("/users/name", tags=["Sign In"])
async def sign_in_for_name(user: SignNameSchema):
    try:
        server_answer = await name_sign(user)
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
    if server_answer == "Password is incorrect":
        raise HTTPException(status_code=401, detail=server_answer)
    if server_answer is None:
        raise HTTPException(status_code=404, detail="User is not found")

    id_user = get_id(user_name=user.name)
    token = access_token(TokenSchema(id_user, "User"))
    return {
        "user":{
            "id": server_answer[0],
            "name": server_answer[1],
            "email": server_answer[3],
            "role": server_answer[4],
            "create at": server_answer[5] },
        "Access_token": token}
