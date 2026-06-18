from flask import Flask
from flask_cors import CORS
from database.db import get_db_connection

from routes.auth_routes import auth_bp
from routes.student_routes import student_bp
from routes.teacher_routes import teacher_bp
from routes.class_routes import class_bp
from routes.subject_routes import subject_bp
from routes.fee_routes import fee_bp
# from routes.attendance_routes import attendance_bp
# from routes.marks_routes import marks_bp

app = Flask(__name__)

CORS(
    app,
    origins=["http://localhost:5173"],
    supports_credentials=True
)

app.register_blueprint(auth_bp)
app.register_blueprint(student_bp)
app.register_blueprint(teacher_bp)
app.register_blueprint(class_bp)
app.register_blueprint(subject_bp)
app.register_blueprint(fee_bp)
# app.register_blueprint(attendance_bp)
# app.register_blueprint(marks_bp)

if __name__ == "__main__":
    app.run(debug=True)