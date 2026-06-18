from flask import request
import jwt

JWT_SECRET = "my-secret-key"
JWT_ALGO = "HS256"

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