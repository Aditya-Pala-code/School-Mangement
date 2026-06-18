from flask import Blueprint,request,jsonify
from database.db import get_db_connection

subject_bp = Blueprint("/subject", __name__)

@subject_bp.route("/subject",methods=["GET"])
def get_subject():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM add_subjects")
    subject = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(subject)

@subject_bp.route("/addsubject", methods=["POST"])
def add_subject():
    data = request.json
    subject_name = data.get("subject_name")

    if not subject_name:
        return jsonify({"success": False, "message": "Class name required"})

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO add_subjects (subject_name) VALUES (%s)",
        (subject_name,)
    )
    conn.commit()   
    cursor.close()
    conn.close()
    return jsonify({"success": True, "message": "Subject added successfully"})

@subject_bp.route("/add-subject-to-class",methods=["POST"])
def add_subject_to_class():

    data = request.json
    class_id = data["class_id"]
    subject_id = data["subject_id"]

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            INSERT INTO class_subjects (class_id, subject_id)
            VALUES (%s, %s)
        """, (class_id, subject_id))

        conn.commit()
        return jsonify({"message": "Subject added to class successfully"})

    except Exception as e:
        return jsonify({"error": "Subject already assigned"}), 400

    finally:
        conn.close()

@subject_bp.route("/class-subject")
def get_class_subjects():

    class_id = request.args.get("class_id")

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT s.id, c.class_name, sb.subject_name
        FROM class_subjects s
        JOIN classes c ON s.class_id = c.id
        JOIN add_subjects sb ON s.subject_id = sb.id
        WHERE s.class_id = %s
    """, (class_id,))

    data = cursor.fetchall()
    conn.close()

    return jsonify(data)


