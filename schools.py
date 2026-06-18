from flask import Flask, request, jsonify, session
from flask_cors import CORS
import mysql.connector
import jwt
from datetime import datetime, timedelta
import time


JWT_SECRET = "my-secret-key"   # strong rakho
JWT_ALGO = "HS256"


app = Flask(__name__)

# 🔐 SECRET KEY
app.secret_key = "super-secret-key"

# 🔥 SESSION COOKIE CONFIG (VERY IMPORTANT)
app.config.update(
    SESSION_COOKIE_SAMESITE="Lax",  # cross-origin allow
    SESSION_COOKIE_SECURE=False      # localhost => False
)

CORS(
    app,
    origins=["http://localhost:5173"],
    supports_credentials=True,   # 🔥 IMPORTANT (cookies/session ke liye)
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"]
)



# ================= DB CONNECTION =================
def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="mysql123+",
        database="schools"
    )


@app.route("/admin/login", methods=["POST"])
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
    
    
@app.route("/teacher/login", methods=["POST"])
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


def verify_jwt():
    auth = request.headers.get("Authorization")
    print("what is auth:",auth)
    print(auth)
    if not auth:
        return None

    try:
        token = auth.split(" ")[1]

        print("this is split:",token)
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])
    except:
        return None


# ================= student =================
@app.route("/student", methods=["GET"])
def get_student():
    start=time.time()
    db = get_db_connection()
    cur = db.cursor(dictionary=True)
    cur.execute("""
        SELECT s.*, c.class_name 
        FROM student s
        JOIN classes c ON s.class_id = c.id
    """)
    print("time of running code:",time.time()-start)
    data = cur.fetchall()
    # print(data)
    return jsonify(data)

@app.route("/addstudent", methods=["POST"])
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

@app.route("/admin/student/update/<int:id>", methods=["PUT"])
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

@app.route("/admin/student/delete/<int:id>", methods=["DELETE"])
def delete_student(id):
    db = get_db_connection()
    cur = db.cursor()
    cur.execute("DELETE FROM student WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message": "Student deleted"})


@app.route("/admin/teacher/list")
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

@app.route("/admin/teacher/add", methods=["POST"])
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

@app.route("/admin/teacher/update/<int:id>", methods=["PUT"])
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

@app.route("/admin/teacher/delete/<int:id>", methods=["DELETE"])
def delete_teacher(id):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("DELETE FROM teacher WHERE id=%s", (id,))
    conn.commit()
    c.close(); conn.close()
    return jsonify({"success": True})

@app.route("/admin/teacher/status/<int:id>", methods=["PUT"])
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

@app.route("/admin/teacher/filter")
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

@app.route("/addclass", methods=["POST"])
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

@app.route("/classes", methods=["GET"])
def get_classes():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM classes")
    classes = cursor.fetchall()
    print(classes)
    cursor.close()
    conn.close()
    return jsonify(classes)

# =============add-subject=======================

@app.route("/addsubject", methods=["POST"])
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

@app.route("/subject", methods=["GET"])
def get_subject():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM add_subjects")
    subject = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(subject)

@app.route("/addfeehead", methods=["POST"])
def add_fee_head():
    data = request.json
    head_name = data.get("head_name")

    if not head_name:
        return jsonify({"success": False, "message": "fee_head name required"})

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO fee_heads (head_name) VALUES (%s)",
        (head_name,)
    )
    conn.commit()   
    cursor.close()
    conn.close()
    return jsonify({"success": True, "message": "feehead added successfully"})

@app.route("/feehead", methods=["GET"])
def get_fee_head():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM fee_heads")
    feehead = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(feehead)

@app.route("/updatefeehead/<int:id>", methods=["PUT"])
def update_fee_head(id):
    data = request.json
    head_name = data.get("head_name")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE fee_heads SET head_name=%s WHERE id=%s",
        (head_name, id)
    )
    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"success": True, "message": "Fee head updated"})

# @app.route("/deletefeehead/<int:id>", methods=["DELETE"])
# def delete_fee_head(id):
#     conn = get_db_connection()
#     cursor = conn.cursor()

#     cursor.execute("DELETE FROM fee_heads WHERE id=%s", (id,))
#     conn.commit()

#     cursor.close()
#     conn.close()

#     return jsonify({"success": True, "message": "Fee head deleted"})

# ---------- SET FEE (ADD) ----------
@app.route("/setfee", methods=["POST"])
def set_fee():
    data = request.json
    class_id = data.get("class_id")
    fee_head_id = data.get("fee_head_id")
    amount = data.get("amount")

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO class_fees (class_id, fee_head_id, amount) VALUES (%s,%s,%s)",
        (class_id, fee_head_id, amount)
    )
    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"success": True, "message": "Fee set successfully"})

# ---------- SET FEE LIST ----------
@app.route("/setfeelist", methods=["GET"])
def set_fee_list():
    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("""
        SELECT cf.id, cf.class_id, cf.fee_head_id,
               c.class_name, f.head_name, cf.amount
        FROM class_fees cf
        JOIN classes c ON cf.class_id = c.id
        JOIN fee_heads f ON cf.fee_head_id = f.id
    """)
    data = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(data)

# ---------- UPDATE FEE ----------
@app.route("/updatefee/<int:id>", methods=["PUT"])
def update_fee(id):
    data = request.json
    class_id = data.get("class_id")
    fee_head_id = data.get("fee_head_id")
    amount = data.get("amount")

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        "UPDATE class_fees SET class_id=%s, fee_head_id=%s, amount=%s WHERE id=%s",
        (class_id, fee_head_id, amount, id)
    )
    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"success": True, "message": "Fee updated successfully"})

@app.route("/students/class/<int:class_id>")
def student_by_class(class_id):
    print("Class Route Hit")
    con = get_db_connection()
    cur = con.cursor(dictionary=True)

    cur.execute(
        "SELECT id,name FROM student WHERE class_id=%s",
        (class_id,)
    )

    data = cur.fetchall()

    con.close()

    return jsonify(data)


@app.route("/student/<int:id>")
def get_student_id(id):

    print("Student Route Hit:", id)

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT s.*, c.class_name
        FROM student s
        LEFT JOIN classes c
        ON s.class_id = c.id
        WHERE s.id=%s
    """, (id,))

    student = cursor.fetchone()

    print(student)

    conn.close()

    if not student:
        return jsonify({"error": "Student not found"}), 404

    return jsonify(student)

# @app.route("/teacher/login", methods=["POST"])
# def teacher_login():
    data = request.json

    db = get_db_connection()
    cur = db.cursor(dictionary=True)

    cur.execute("""
        SELECT 
            t.id,
            t.name,
            c.name AS class_name,
            t.class_id,
            t.section
        FROM teacher t
        JOIN classes c ON c.id = t.class_id
        WHERE t.email=%s AND t.password=%s
    """, (data["email"], data["password"]))

    teacher = cur.fetchone()

    if not teacher:
        return jsonify({"error": "Invalid login"}), 401

    # session store
    session["teacher_id"] = teacher["id"]
    session["class_id"] = teacher["class_id"]
    session["section"] = teacher["section"]

    return jsonify({
        "teacher_name": teacher["name"],
        "class_name": teacher["class_name"],
        "section": teacher["section"]
    })



# @app.route("/student/<int:id>", methods=["GET"])
# def get_student_id(id):
#     print(id)
#     conn = get_db_connection()
#     cursor = conn.cursor(dictionary=True)
#     cursor.execute("SELECT s.*, c.class_name FROM student s LEFT JOIN classes c ON s.class_id = c.id WHERE s.id=%s", (id,))
#     student = cursor.fetchone()
#     conn.close()
#     if not student:
#         return jsonify({"error": "Student not found"}), 404
#     return jsonify(student)

@app.route("/class_fees/<int:class_id>")
def get_class_fees(class_id):
    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("""
        SELECT 
            cf.id AS class_fee_id,
            cf.fee_head_id,
            f.head_name AS name,
            cf.amount
        FROM class_fees cf
        JOIN fee_heads f ON cf.fee_head_id = f.id
        WHERE cf.class_id = %s
    """, (class_id,))
    data = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(data)

@app.route("/assign_fee", methods=["POST"])
def assign_fee():
    data = request.json
    print(data)
    student_id = data["student_id"]
    fees = data["fees"]

    conn = get_db_connection()
    cur = conn.cursor()

    for f in fees:
        cur.execute("""
            INSERT INTO student_fee (student_id, fee_head_id, amount)
            VALUES (%s,%s,%s)
        """, (student_id, f["fee_head_id"], f["amount"]))

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"success": True, "message": "Fee assigned"})

@app.route("/student-fees/<int:student_id>")
def student_fee(student_id):
    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    # student info
    cur.execute("""
        SELECT s.name, c.class_name
        FROM student s
        JOIN classes c ON s.class_id = c.id
        WHERE s.id=%s
    """, (student_id,))
    student = cur.fetchone()

    if not student:
        return jsonify({"error": "Student not found"}), 404

    # fees + paid
    cur.execute("""
        SELECT 
            sf.id AS student_fee_id,
            fh.head_name,
            sf.amount,
            IFNULL(SUM(fpd.paid_amount), 0) AS paid
        FROM student_fee sf
        JOIN fee_heads fh ON sf.fee_head_id = fh.id
        LEFT JOIN fee_payment_details fpd
            ON sf.id = fpd.student_fee_id
        WHERE sf.student_id = %s
        GROUP BY sf.id
    """, (student_id,))

    fees = cur.fetchall()
    cur.close()
    conn.close()

    return jsonify({"student": student, "fees": fees})


# ----------------- Pay Fee Multi -----------------
@app.route("/pay-fee-multi", methods=["POST"])
def pay_fee_multi():
    data = request.json
    student_id = data["student_id"]
    payments = data["payments"]

    conn = get_db_connection()
    cur = conn.cursor()

    try:
        total = sum(p["amount"] for p in payments)

        # receipt
        cur.execute(
            "INSERT INTO fee_payments (student_id, total_paid) VALUES (%s,%s)",
            (student_id, total)
        )
        payment_id = cur.lastrowid

        # fee wise payment
        for p in payments:
            cur.execute("""
                INSERT INTO fee_payment_details
                (payment_id, student_fee_id, paid_amount)
                VALUES (%s,%s,%s)
            """, (payment_id, p["student_fee_id"], p["amount"]))

        conn.commit()
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)})
    finally:
        cur.close()
        conn.close()

    return jsonify({"success": True})

@app.route("/daily-fee-payments")
def daily_fee_payments():
    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    cur.execute("""
        SELECT 
            DATE(fp.payment_date) AS payment_date,
            s.name AS student_name,
            c.class_name,
            fh.head_name,
            fpd.paid_amount,
            fp.payment_mode
        FROM fee_payment_details fpd
        JOIN fee_payments fp ON fpd.payment_id = fp.id
        JOIN student_fee sf ON fpd.student_fee_id = sf.id
        JOIN fee_heads fh ON sf.fee_head_id = fh.id
        JOIN student s ON fp.student_id = s.id
        JOIN classes c ON s.class_id = c.id
        WHERE DATE(fp.payment_date) = CURDATE()
        ORDER BY fp.payment_date DESC
    """)

    data = cur.fetchall()
    cur.close()
    conn.close()

    return jsonify(data)



@app.route("/fee-payments-report", methods=["GET"])
def fee_payment_report():
    from_date = request.args.get("from")
    to_date = request.args.get("to")

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    query = """
        SELECT
            DATE(fp.payment_date) AS payment_date,
            s.name AS student_name,
            c.class_name,
            fh.head_name,
            fpd.paid_amount,
            fp.payment_mode
        FROM fee_payment_details fpd
        JOIN fee_payments fp ON fp.id = fpd.payment_id
        JOIN student_fee sf ON sf.id = fpd.student_fee_id
        JOIN student s ON s.id = sf.student_id
        JOIN classes c ON c.id = s.class_id
        JOIN fee_heads fh ON fh.id = sf.fee_head_id
    """

    params = []

    if from_date and to_date:
        query += """
            WHERE DATE 
            BETWEEN %s AND %s
        """
        params.extend([from_date, to_date])

    query += " ORDER BY fp.payment_date DESC"

    cur.execute(query, params)
    rows = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify(rows)

@app.route("/dues-report", methods=["GET"])
def dues_report():
    class_id = request.args.get("class_id")
    section = request.args.get("section")
    fee_head_id = request.args.get("fee_head_id")

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    query = """
        SELE CT
            s.id AS student_id,
            s.name AS student_name,
            s.section,
            c.class_name,
            fh.head_name,
            sf.amount AS total_fee,
            IFNULL(SUM(fpd.paid_amount),0) AS paid,
            (sf.amount - IFNULL(SUM(fpd.paid_amount),0)) AS due
        FROM student_fee sf
        JOIN student s ON s.id = sf.student_id
        JOIN classes c ON c.id = s.class_id
        JOIN fee_heads fh ON fh.id = sf.fee_head_id
        LEFT JOIN fee_payment_details fpd
            ON fpd.student_fee_id = sf.id
        WHERE 1=1
    """

    params = []

    if class_id:
        query += " AND s.class_id = %s"
        params.append(class_id)

    if section:
        query += " AND s.section = %s"
        params.append(section)

    if fee_head_id:
        query += " AND fh.id = %s"
        params.append(fee_head_id)

    query += """
        GROUP BY sf.id
        HAVING due > 0
        ORDER BY c.class_name, s.section, s.name
    """

    cur.execute(query, params)
    rows = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify(rows)

@app.route("/teacher/my-class-students")
def my_class_students():
    user = verify_jwt()
    print("this is user:",user)

    if not user:
        return jsonify({"error": "Unauthorized"}), 401

    class_id = user["class_id"]
    section = user["section"]
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        "SELECT id, name, roll_no, email FROM student WHERE class_id=%s AND section=%s",
        (class_id, section)
    )

    students = cursor.fetchall()

    return jsonify(students)

@app.route("/teacher/today-attendance")
def today_attendance():
    user = verify_jwt()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401

    class_id = user["class_id"]

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    cur.execute("""
        SELECT a.student_id, a.is_present
        FROM attendance a
        JOIN student s ON a.student_id = s.id
        WHERE s.class_id = %s
        AND a.date = CURDATE()
    """, (class_id,))

    rows = cur.fetchall()

    result = {}
    for row in rows:
        result[row["student_id"]] = "Present" if row["is_present"] else "Absent"

    cur.close()
    conn.close()

    return jsonify(result)


# ---------------- MARK ATTENDANCE ----------------
@app.route("/teacher/mark-attendance", methods=["POST"])
def mark_attendance():
    user = verify_jwt()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json
    attendance = data["attendance"]
    print(attendance)

    conn = get_db_connection()
    cur = conn.cursor()

    for student_id, value in attendance.items():
        is_present = 1 if value == "Present" else 0

        cur.execute("""
            INSERT INTO attendance (student_id, date, is_present)
            VALUES (%s, CURDATE(), %s)
            ON DUPLICATE KEY UPDATE is_present=%s
        """, (student_id, is_present, is_present))

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({"success": True})

@app.route("/add-subject-to-class", methods=["POST"])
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

@app.route("/class-subjects")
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

 
@app.route("/teacher/load-marks-data")
def load_marks_data():
    user = verify_jwt()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401

    class_id = user["class_id"]
    section = user["section"]

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    # Students
    cur.execute("""
        SELECT id, name, roll_no
        FROM student
        WHERE class_id=%s AND section=%s
    """, (class_id, section))
    students = cur.fetchall()

    # Subjects (class wise)
    cur.execute("""
        SELECT s.id, s.subject_name
        FROM class_subjects cs
        JOIN add_subjects s ON cs.subject_id = s.id
        WHERE cs.class_id=%s
    """, (class_id,))
    subjects = cur.fetchall()

    # Exams
    cur.execute("SELECT * FROM exam_type")
    exams = cur.fetchall()

    conn.close()

    return jsonify({
        "students": students,
        "subjects": subjects,
        "exams": exams
    })


@app.route("/teacher/add-marks", methods=["POST"])
def add_marks():
    user = verify_jwt()
    if not user:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json
    subject_id = data["subject_id"]
    exam_id = data["exam_id"]
    marks_list = data["marks"]

    class_id = user["class_id"]
    teacher_id = user["teacher_id"]

    conn = get_db_connection()
    cur = conn.cursor()

    for m in marks_list:
        student_id = m["student_id"]
        marks = m["marks"]

        cur.execute("""
            INSERT INTO marks 
            (student_id, class_id, subject_id, exam_id, marks_obtained, teacher_id)
            VALUES (%s,%s,%s,%s,%s,%s)
            ON DUPLICATE KEY UPDATE marks_obtained=%s
        """, (
            student_id, class_id, subject_id, exam_id,
            marks, teacher_id, marks
        ))

    conn.commit()
    conn.close()

    return jsonify({"message": "Marks saved successfully"})



# ================= RUN =================
if __name__ == "__main__":
   app.run(host="0.0.0.0", port=5000, debug=True)



