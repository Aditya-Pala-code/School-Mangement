import jwt
from flask import request
from config import JWT_SECRET, JWT_ALGO

def verify_jwt():

    auth = request.headers.get("Authorization")

    if not auth:
        return None

    try:
        token = auth.split(" ")[1]
        return jwt.decode(
            token,
            JWT_SECRET,
            algorithms=[JWT_ALGO]
        )

    except:
        return None