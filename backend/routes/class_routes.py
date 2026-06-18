from flask import Blueprint,request,jsonify
from database.db import get_db_connection

class_bp = Blueprint("class", __name__)

@class_bp.route("/classes")
def get_classes():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM classes")
    classes = cursor.fetchall()
    print(classes)
    cursor.close()
    conn.close()
    return jsonify(classes)

@class_bp.route("/addclass", methods=["POST"])
def add_class():
    data = request.json
    print(data)
    class_name = data.get("class_name")

    if(not class_name):
        return jsonify({"success": False, "message": "Class name required"})

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO classes (class_name) VALUES (%s)",
        (class_name,)
    )
    conn.commit()   
    cursor.close()
    conn.close()
    return jsonify({"success": True, "message": "Class added successfully"})