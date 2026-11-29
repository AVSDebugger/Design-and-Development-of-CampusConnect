
from flask import Blueprint, request, jsonify
from config import get_db_connection
from werkzeug.security import generate_password_hash
import re
import mysql.connector
import os
import uuid
from werkzeug.utils import secure_filename
from flask import send_from_directory

alumni_bp = Blueprint("alumni", __name__)


@alumni_bp.route("/api/alumni/register", methods=["POST"])
def alumni_register():

    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    phone = data.get("phone", "").strip()
    course = data.get("course", "").strip()
    passing_year = data.get("passingYear")
    prn = data.get("prn", "").strip()
    password = data.get("password", "")
    confirm_password = data.get("confirmPassword", "")

    # Validate required fields
    if not all([name, email, phone, course, passing_year, prn, password]):
        return jsonify({
            "status": "error",
            "message": "All fields are required"
        }), 400

    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        return jsonify({
            "status": "error",
            "message": "Invalid email address"
        }), 400

    if not re.match(r"^[6-9]\d{9}$", phone):
        return jsonify({
            "status": "error",
            "message": "Invalid mobile number"
        }), 400

    if len(password) < 8:
        return jsonify({
            "status": "error",
            "message": "Password must contain at least 8 characters"
        }), 400

    if password != confirm_password:
        return jsonify({
            "status": "error",
            "message": "Passwords do not match"
        }), 400

    try:
        passing_year = int(passing_year)
    except (ValueError, TypeError):
        return jsonify({
            "status": "error",
            "message": "Invalid passing year"
        }), 400

    if passing_year < 1980 or passing_year > 2035:
        return jsonify({
            "status": "error",
            "message": "Invalid passing year"
        }), 400

    hashed_password = generate_password_hash(password)

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        # Find selected course
        cursor.execute(
            "SELECT course_id FROM courses WHERE course_name = %s",
            (course,)
        )

        course_data = cursor.fetchone()

        if not course_data:
            return jsonify({
                "status": "error",
                "message": "Selected course not found"
            }), 400

        course_id = course_data[0]

        # Insert alumni registration
        cursor.execute(
            """
            INSERT INTO alumni
            (full_name, email, phone, course_id,
             passing_year, prn, password_hash)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (
                name, email, phone, course_id,
                passing_year, prn, hashed_password
            )
        )

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Registration submitted successfully! Your account is pending admin verification."
        }), 201

    except mysql.connector.IntegrityError:
        if connection:
            connection.rollback()

        return jsonify({
            "status": "error",
            "message": "Email or PRN number is already registered"
        }), 409

    except Exception as e:
        if connection:
            connection.rollback()

        print("Registration Error:", e)

        return jsonify({
            "status": "error",
            "message": "Registration failed. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

# =========================================
# ALUMNI PROFILE - FETCH PROFILE
# =========================================

@alumni_bp.route("/api/alumni/profile/<int:alumni_id>", methods=["GET"])
def get_alumni_profile(alumni_id):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        # Fetch basic profile details
        cursor.execute("""
            SELECT
                a.alumni_id,
                a.full_name,
                a.email,
                a.phone,
                a.location,
                c.course_name,
                a.passing_year,
                a.prn,
                a.skills,
                a.bio,
                a.profile_photo,
                a.verification_status
            FROM alumni a
            JOIN courses c ON a.course_id = c.course_id
            WHERE a.alumni_id = %s
        """, (alumni_id,))

        row = cursor.fetchone()

        if not row:
            return jsonify({
                "status": "error",
                "message": "Alumni profile not found"
            }), 404

        # Fetch work experiences
        cursor.execute("""
            SELECT
                company,
                designation,
                employment_type,
                start_date,
                end_date,
                is_current,
                description
            FROM alumni_experiences
            WHERE alumni_id = %s
            ORDER BY experience_id ASC
        """, (alumni_id,))

        experiences = cursor.fetchall()

        work_experiences = []

        for exp in experiences:
            work_experiences.append({
                "company": exp[0],
                "designation": exp[1],
                "employmentType": exp[2],
                "startDate": exp[3].isoformat() if exp[3] else "",
                "endDate": exp[4].isoformat() if exp[4] else "",
                "current": bool(exp[5]),
                "description": exp[6] or ""
            })

        return jsonify({
            "status": "success",
            "profile": {
                "alumni_id": row[0],
                "name": row[1],
                "email": row[2],
                "phone": row[3],
                "location": row[4] or "",
                "course": row[5],
                "passingYear": row[6],
                "prn": row[7],
                "skills": row[8] or "",
                "bio": row[9] or "",
                "profile_photo": row[10] or "",
                "verification_status": row[11],
                "workExperiences": work_experiences
            }
        }), 200

    except Exception as e:
        print("Fetch Profile Error:", e)

        return jsonify({
            "status": "error",
            "message": "Unable to fetch profile"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# =========================================
# ALUMNI PROFILE - UPDATE PROFILE
# =========================================

@alumni_bp.route("/api/alumni/profile/<int:alumni_id>", methods=["PUT"])
def update_alumni_profile(alumni_id):

    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "Invalid request data"
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    phone = data.get("phone", "").strip()
    location = data.get("location", "").strip()
    course = data.get("course", "").strip()
    passing_year = data.get("passingYear")
    prn = data.get("prn", "").strip()
    skills = data.get("skills", "").strip()
    bio = data.get("bio", "").strip()
    work_experiences = data.get("workExperiences", [])

    if not all([name, email, phone, course, passing_year, prn]):
        return jsonify({
            "status": "error",
            "message": "Please fill all required profile fields"
        }), 400

    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        return jsonify({
            "status": "error",
            "message": "Invalid email address"
        }), 400

    if not re.match(r"^[6-9]\d{9}$", phone):
        return jsonify({
            "status": "error",
            "message": "Invalid mobile number"
        }), 400

    try:
        passing_year = int(passing_year)
    except (ValueError, TypeError):
        return jsonify({
            "status": "error",
            "message": "Invalid passing year"
        }), 400

    if passing_year < 1980 or passing_year > 2035:
        return jsonify({
            "status": "error",
            "message": "Invalid passing year"
        }), 400

    if not isinstance(work_experiences, list):
        return jsonify({
            "status": "error",
            "message": "Invalid work experience data"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        # Check whether alumni exists
        cursor.execute(
            "SELECT alumni_id FROM alumni WHERE alumni_id = %s",
            (alumni_id,)
        )

        if not cursor.fetchone():
            return jsonify({
                "status": "error",
                "message": "Alumni profile not found"
            }), 404

        # Find selected course
        cursor.execute(
            "SELECT course_id FROM courses WHERE course_name = %s",
            (course,)
        )

        course_data = cursor.fetchone()

        if not course_data:
            return jsonify({
                "status": "error",
                "message": "Selected course not found"
            }), 400

        course_id = course_data[0]

        # Update basic profile
        cursor.execute("""
            UPDATE alumni
            SET
                full_name = %s,
                email = %s,
                phone = %s,
                location = %s,
                course_id = %s,
                passing_year = %s,
                prn = %s,
                skills = %s,
                bio = %s
            WHERE alumni_id = %s
        """, (
            name, email, phone, location,
            course_id, passing_year, prn,
            skills, bio, alumni_id
        ))

        # Replace saved work experiences with submitted list
        cursor.execute(
            "DELETE FROM alumni_experiences WHERE alumni_id = %s",
            (alumni_id,)
        )

        for exp in work_experiences:

            company = exp.get("company", "").strip()
            designation = exp.get("designation", "").strip()

            # Skip completely empty experience cards
            if not company and not designation:
                continue

            start_date = exp.get("startDate") or None
            end_date = exp.get("endDate") or None
            is_current = bool(exp.get("current", False))

            if is_current:
                end_date = None

            cursor.execute("""
                INSERT INTO alumni_experiences
                (
                    alumni_id,
                    company,
                    designation,
                    employment_type,
                    start_date,
                    end_date,
                    is_current,
                    description
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                alumni_id,
                company,
                designation,
                exp.get("employmentType") or None,
                start_date,
                end_date,
                is_current,
                exp.get("description", "")
            ))

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Profile updated successfully!"
        }), 200

    except mysql.connector.IntegrityError:
        if connection:
            connection.rollback()

        return jsonify({
            "status": "error",
            "message": "Email or PRN number is already registered"
        }), 409

    except Exception as e:
        if connection:
            connection.rollback()

        print("Update Profile Error:", e)

        return jsonify({
            "status": "error",
            "message": "Profile update failed. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

# =========================================
# ALUMNI PROFILE PHOTO UPLOAD
# =========================================

UPLOAD_FOLDER = os.path.join(
    os.path.dirname(os.path.dirname(__file__)),
    "uploads",
    "profile_photos"
)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

def allowed_photo(filename):
    return (
        "." in filename and
        filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


@alumni_bp.route(
    "/api/alumni/upload-photo/<int:alumni_id>",
    methods=["POST"]
)
def upload_profile_photo(alumni_id):

    if "photo" not in request.files:
        return jsonify({
            "status": "error",
            "message": "Please select a profile photo."
        }), 400

    photo = request.files["photo"]

    if not photo.filename:
        return jsonify({
            "status": "error",
            "message": "No file selected."
        }), 400

    if not allowed_photo(photo.filename):
        return jsonify({
            "status": "error",
            "message": "Only PNG, JPG, JPEG and WEBP images are allowed."
        }), 400

    connection = None
    cursor = None

    try:
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)

        extension = photo.filename.rsplit(".", 1)[1].lower()
        filename = secure_filename(
            f"{alumni_id}_{uuid.uuid4().hex}.{extension}"
        )

        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT alumni_id FROM alumni WHERE alumni_id = %s",
            (alumni_id,)
        )

        if not cursor.fetchone():
            return jsonify({
                "status": "error",
                "message": "Alumni account not found."
            }), 404

        photo.save(os.path.join(UPLOAD_FOLDER, filename))

        cursor.execute(
            """
            UPDATE alumni
            SET profile_photo = %s
            WHERE alumni_id = %s
            """,
            (filename, alumni_id)
        )

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Profile photo uploaded successfully!",
            "photo_url": f"/api/alumni/photo/{filename}"
        }), 200

    except Exception as e:

        if connection:
            connection.rollback()

        print("Profile Photo Error:", e)

        return jsonify({
            "status": "error",
            "message": "Photo upload failed."
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


@alumni_bp.route(
    "/api/alumni/photo/<filename>",
    methods=["GET"]
)
def get_profile_photo(filename):

    return send_from_directory(
        UPLOAD_FOLDER,
        filename
    )
# =========================================
# ALUMNI PROFILE PHOTO REMOVE
# =========================================

@alumni_bp.route(
    "/api/alumni/remove-photo/<int:alumni_id>",
    methods=["POST"]
)
def remove_profile_photo(alumni_id):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT profile_photo FROM alumni WHERE alumni_id = %s",
            (alumni_id,)
        )

        row = cursor.fetchone()

        if not row:
            return jsonify({
                "status": "error",
                "message": "Alumni account not found."
            }), 404

        filename = row[0]

        cursor.execute(
            """
            UPDATE alumni
            SET profile_photo = NULL
            WHERE alumni_id = %s
            """,
            (alumni_id,)
        )

        connection.commit()

        if filename:
            photo_path = os.path.join(UPLOAD_FOLDER, filename)

            if os.path.isfile(photo_path):
                try:
                    os.remove(photo_path)
                except OSError as file_error:
                    print("Photo File Delete Error:", file_error)

        return jsonify({
            "status": "success",
            "message": "Profile photo removed successfully."
        }), 200

    except Exception as e:
        if connection:
            connection.rollback()

        print("Remove Photo Error:", e)

        return jsonify({
            "status": "error",
            "message": "Unable to remove profile photo."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()