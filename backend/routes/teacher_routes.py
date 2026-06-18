from flask import Blueprint,jsonify,request
from database.db import get_db_connection

teacher_bp = Blueprint("teacher", __name__)

@teacher_bp.route("/admin/teacher/list")
def teacher_list():
    conn = get_db_connection()
    c = conn.cursor(dictionary=True)
    c.execute("""
  SELECT t.*, c.class_name, s.subject_name
  FROM teacher t
  JOIN classes c ON t.class_id = c.id
  JOIN add_subjects s ON t.subject_id = s.id
""")


    data = c.fetchall()
    c.close(); conn.close()
    return jsonify(data)

@teacher_bp.route("/admin/teacher/add", methods=["POST"])
def add_teacher():
    d = request.json
    conn = get_db_connection()
    c = conn.cursor()

    c.execute("""
        INSERT INTO teacher
        (name,email,phone,subject_id,class_id,password,status)
        VALUES (%s,%s,%s,%s,%s,%s,'active')
    """, (
        d["name"], d["email"], d["phone"],
        d["subject_id"], d["class_id"], d["password"]
    ))

    conn.commit()
    c.close(); conn.close()
    return jsonify({"success": True})

@teacher_bp.route("/admin/teacher/update/<int:id>", methods=["PUT"])
def update_teacher(id):
    d = request.json
    conn = get_db_connection()
    c = conn.cursor()
    print( "ye hai update",d)

    c.execute("""
        UPDATE teacher SET
        name=%s, email=%s, phone=%s,
        subject_id=%s, class_id=%s,section=%s
        WHERE id=%s
    """, (
        d["name"], d["email"], d["phone"],
        d["subject_id"], d["class_id"],d["section"], id
    ))

    conn.commit()
    c.close(); conn.close()
    return jsonify({"success": True})

@teacher_bp.route("/admin/teacher/delete/<int:id>", methods=["DELETE"])
def delete_teacher(id):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("DELETE FROM teacher WHERE id=%s", (id,))
    conn.commit()
    c.close(); conn.close()
    return jsonify({"success": True})
    
@teacher_bp.route("/admin/teacher/status/<int:id>",methods=["PUT"])
def toggle_status(id):
    conn = get_db_connection()
    c = conn.cursor(dictionary=True)

    c.execute("SELECT status FROM teacher WHERE id=%s", (id,))
    t = c.fetchone()
    new_status = "inactive" if t["status"] == "active" else "active"

    c.execute("UPDATE teacher SET status=%s WHERE id=%s", (new_status, id))
    conn.commit()
    c.close(); conn.close()
    return jsonify({"success": True, "status": new_status})    

@teacher_bp.route("/admin/teacher/filter")
def filter_teacher():
    subject = request.args.get("subject")
    conn = get_db_connection()
    c = conn.cursor(dictionary=True)

    if subject:
        c.execute("SELECT * FROM teacher WHERE subject=%s", (subject,))
    else:
        c.execute("SELECT * FROM teacher")

    data = c.fetchall()
    c.close(); conn.close()
    return jsonify(data)


