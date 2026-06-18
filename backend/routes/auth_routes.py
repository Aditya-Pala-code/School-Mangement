from flask import Blueprint, request, jsonify
from database.db import get_db_connection
# from utils import verify_jwt
import os
import jwt
from datetime import datetime, timedelta

# JWT configuration (can be overridden via environment variables)
JWT_SECRET = os.getenv("JWT_SECRET", "change_this_secret")
JWT_ALGO = os.getenv("JWT_ALGO", "HS256")

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json 
    print(data)
    admin_id = data.get("adminId") 
    password = data.get("password")

    if not admin_id or not password:
        return jsonify({"success": False, "message": "Missing fields"})

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM admin WHERE admin_id=%s AND password=%s"
    cursor.execute(query, (admin_id, password))
    admin = cursor.fetchone()
    print(admin)

    cursor.close()
    conn.close()

    if admin:
        return jsonify({
            "success": True,
            "message": "Login successful"
        })
    else:
        return jsonify({
            "success": False,
            "message": "Invalid Admin ID or Password"
        })
    


@auth_bp.route("/teacher/login", methods=["POST"])
def teacher_login():
    data = request.json
    print(data)

    email = data.get("email")  # ya email
    password = data.get("password")

    conn = get_db_connection()              # ✅ FIX
    cursor = conn.cursor(dictionary=True)   # ✅ FIX

    cursor.execute(
        "SELECT * FROM teacher WHERE email=%s AND password=%s",
        (email, password)
    )

    teacher = cursor.fetchone()

    if teacher:
        payload = {
            "teacher_id": teacher["id"],
            "class_id": teacher["class_id"],
            "section": teacher["section"],
            "exp": datetime.utcnow() + timedelta(hours=2)
        }

        token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)
        print("hello this is token")
        print(token)

        return jsonify({
                "success": True,
                "token": token
                    })

    return jsonify({"error": "Invalid login"}), 401
