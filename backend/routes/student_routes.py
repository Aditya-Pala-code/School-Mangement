from flask import Blueprint,request,jsonify
from database.db import get_db_connection

student_bp = Blueprint("student", __name__)

@student_bp.route("/student")
def get_students():
    # start=time.time()
    db = get_db_connection()
    cur = db.cursor(dictionary=True)
    cur.execute("""
        SELECT s.*, c.class_name 
        FROM student s
        JOIN classes c ON s.class_id = c.id
    """)
    # print("time of running code:",time.time()-start)
    data = cur.fetchall()
    # print(data)
    return jsonify(data)



@student_bp.route("/addstudent", methods=["POST"])
def add_student():
    data = request.json
    db = get_db_connection()
    cur = db.cursor()
    cur.execute("""
        INSERT INTO student (name, roll_no, class_id, section, email, phone)
        VALUES (%s,%s,%s,%s,%s,%s)
    """, (
        data["name"], data["roll_no"], data["class_id"],
        data["section"], data["email"], data["phone"]
    ))
    db.commit()
    return jsonify({"message": "Student added"})


@student_bp.route("/admin/student/update/<int:id>", methods=["PUT"])
def update_student(id):
    data = request.json
    db = get_db_connection()
    cur = db.cursor()
    cur.execute("""
        UPDATE student SET
        name=%s, roll_no=%s, class_id=%s,
        section=%s, email=%s, phone=%s
        WHERE id=%s
    """, (
        data["name"], data["roll_no"], data["class_id"],
        data["section"], data["email"], data["phone"], id
    ))
    db.commit()
    return jsonify({"message": "Student updated"})


@student_bp.route("/admin/student/delete/<int:id>", methods=["DELETE"])
def delete_student(id):
    db = get_db_connection()
    cur = db.cursor()
    cur.execute("DELETE FROM student WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message": "Student deleted"})