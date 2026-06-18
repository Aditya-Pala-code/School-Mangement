from flask import Blueprint,request,jsonify
from database.db import get_db_connection

fee_bp = Blueprint("fee", __name__)

@fee_bp.route("/addfeehead", methods=["POST"])
def add_fee_head():
    data=request.json
    head_name=data.get("head_name")

    if not head_name:
        return jsonify({"success":False,"message":"fee_head name required"})
    
    conn =get_db_connection()
    cursor=conn.cursor()

    cursor.execute(
        "INSERT INTO fee_heads (head_name) VALUES (%s) ",(head_name,)
    )
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"success":True,"message":
    "feehead added successfully"})

@fee_bp.route("/setfee", methods=["POST"])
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

@fee_bp.route("/assign_fee", methods=["POST"])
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

@fee_bp.route("/pay-fee-multi", methods=["POST"])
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

@fee_bp.route("/dues-report")
def dues_report():
    class_id = request.args.get("class_id")
    section = request.args.get("section")
    fee_head_id = request.args.get("fee_head_id")

    conn = get_db_connection()
    cur = conn.cursor(dictionary=True)

    query = """
        SELECT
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

@fee_bp.route("/feehead",methods=["GET"])
def get_fee_head():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM fee_heads")
    feehead = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(feehead)

@fee_bp.route("/updatefeehead/<int:id>",methods=["PUT"])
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

@fee_bp.route("/setfeelist",methods=["GET"])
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

