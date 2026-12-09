from flask import Blueprint, request, jsonify
from config import get_db_connection
import mysql.connector
from datetime import datetime, date, time

events_bp = Blueprint("events", __name__)


# -----------------------------------------
# ALUMNI: VIEW UPCOMING EVENTS
# -----------------------------------------
@events_bp.route("/api/events", methods=["GET"])
def get_events():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT
                e.event_id,
                e.title,
                e.description,
                e.event_date,
                e.event_time,
                e.venue,
                e.registration_deadline,
                e.capacity,
                e.status,
                COUNT(er.registration_id) AS registered_count
            FROM events e
            LEFT JOIN event_registrations er
                ON e.event_id = er.event_id
                AND er.status = 'Registered'
            WHERE e.status = 'Upcoming'
            GROUP BY e.event_id
            ORDER BY e.event_date ASC, e.event_time ASC
        """)

        rows = cursor.fetchall()
        events = []

        for row in rows:
            events.append({
                "event_id": row[0],
                "title": row[1],
                "description": row[2] or "",
                "event_date": row[3].isoformat() if row[3] else "",
                "event_time": str(row[4]) if row[4] else "",
                "venue": row[5] or "",
                "registration_deadline": (
                    row[6].isoformat() if row[6] else ""
                ),
                "capacity": row[7],
                "status": row[8],
                "registered_count": row[9]
            })

        return jsonify({"status": "success", "events": events}), 200

    except Exception as e:
        print("Get Events Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to fetch events"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


# -----------------------------------------
# ADMIN: VIEW ALL EVENTS
# -----------------------------------------
@events_bp.route("/api/admin/events", methods=["GET"])
def admin_get_events():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT
                e.event_id,
                e.title,
                e.description,
                e.event_date,
                e.event_time,
                e.venue,
                e.registration_deadline,
                e.capacity,
                e.status,
                COUNT(er.registration_id)
            FROM events e
            LEFT JOIN event_registrations er
                ON e.event_id = er.event_id
                AND er.status = 'Registered'
            GROUP BY e.event_id
            ORDER BY e.event_date DESC
        """)

        rows = cursor.fetchall()
        events = []

        for row in rows:
            events.append({
                "event_id": row[0],
                "title": row[1],
                "description": row[2] or "",
                "event_date": row[3].isoformat() if row[3] else "",
                "event_time": str(row[4]) if row[4] else "",
                "venue": row[5] or "",
                "registration_deadline": (
                    row[6].isoformat() if row[6] else ""
                ),
                "capacity": row[7],
                "status": row[8],
                "registered_count": row[9]
            })

        return jsonify({"status": "success", "events": events}), 200

    except Exception as e:
        print("Admin Get Events Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to fetch events"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


# -----------------------------------------
# ADMIN: CREATE EVENT
# -----------------------------------------
@events_bp.route("/api/admin/events", methods=["POST"])
def create_event():
    data = request.get_json(silent=True) or {}

    title = data.get("title", "").strip()
    description = data.get("description", "").strip()
    event_date = data.get("event_date")
    event_time = data.get("event_time") or None
    venue = data.get("venue", "").strip()
    registration_deadline = data.get("registration_deadline") or None
    capacity = data.get("capacity")
    created_by = data.get("created_by") or None

    if not title or not event_date:
        return jsonify({
            "status": "error",
            "message": "Event title and date are required"
        }), 400

    try:
        capacity = int(capacity) if capacity not in (None, "") else None
        if capacity is not None and capacity < 1:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({
            "status": "error",
            "message": "Capacity must be a positive number"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO events
            (title, description, event_date, event_time, venue,
             registration_deadline, capacity, created_by)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """, (
            title, description, event_date, event_time, venue,
            registration_deadline, capacity, created_by
        ))

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Event created successfully",
            "event_id": cursor.lastrowid
        }), 201

    except Exception as e:
        if connection:
            connection.rollback()
        print("Create Event Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to create event"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


# -----------------------------------------
# ADMIN: UPDATE EVENT
# -----------------------------------------
@events_bp.route("/api/admin/events/<int:event_id>", methods=["PUT"])
def update_event(event_id):
    data = request.get_json(silent=True) or {}

    title = data.get("title", "").strip()
    description = data.get("description", "").strip()
    event_date = data.get("event_date")
    event_time = data.get("event_time") or None
    venue = data.get("venue", "").strip()
    registration_deadline = data.get("registration_deadline") or None
    capacity = data.get("capacity")
    status = data.get("status", "Upcoming")

    if not title or not event_date:
        return jsonify({
            "status": "error",
            "message": "Event title and date are required"
        }), 400

    if status not in ("Upcoming", "Completed", "Cancelled"):
        return jsonify({
            "status": "error",
            "message": "Invalid event status"
        }), 400

    try:
        capacity = int(capacity) if capacity not in (None, "") else None
        if capacity is not None and capacity < 1:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({
            "status": "error",
            "message": "Capacity must be a positive number"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            UPDATE events
            SET title = %s,
                description = %s,
                event_date = %s,
                event_time = %s,
                venue = %s,
                registration_deadline = %s,
                capacity = %s,
                status = %s
            WHERE event_id = %s
        """, (
            title, description, event_date, event_time, venue,
            registration_deadline, capacity, status, event_id
        ))

        if cursor.rowcount == 0:
            return jsonify({
                "status": "error",
                "message": "Event not found or no changes made"
            }), 404

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Event updated successfully"
        }), 200

    except Exception as e:
        if connection:
            connection.rollback()
        print("Update Event Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to update event"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


# -----------------------------------------
# ADMIN: DELETE EVENT
# -----------------------------------------
@events_bp.route("/api/admin/events/<int:event_id>", methods=["DELETE"])
def delete_event(event_id):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "DELETE FROM events WHERE event_id = %s",
            (event_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({
                "status": "error",
                "message": "Event not found"
            }), 404

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Event deleted successfully"
        }), 200

    except Exception as e:
        if connection:
            connection.rollback()
        print("Delete Event Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to delete event"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


# -----------------------------------------
# ALUMNI: REGISTER FOR EVENT
# -----------------------------------------
@events_bp.route("/api/events/<int:event_id>/register", methods=["POST"])
def register_for_event(event_id):
    data = request.get_json(silent=True) or {}
    alumni_id = data.get("alumni_id")

    if not alumni_id:
        return jsonify({
            "status": "error",
            "message": "Alumni ID is required"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT event_date, registration_deadline, capacity, status
            FROM events
            WHERE event_id = %s
        """, (event_id,))

        event = cursor.fetchone()

        if not event:
            return jsonify({
                "status": "error",
                "message": "Event not found"
            }), 404

        event_date, deadline, capacity, status = event

        if status != "Upcoming":
            return jsonify({
                "status": "error",
                "message": "Registration is not available for this event"
            }), 400

        cursor.execute("""
            SELECT COUNT(*)
            FROM event_registrations
            WHERE event_id = %s AND status = 'Registered'
        """, (event_id,))

        registered_count = cursor.fetchone()[0]

        if capacity is not None and registered_count >= capacity:
            return jsonify({
                "status": "error",
                "message": "This event is full"
            }), 400

        cursor.execute("""
            SELECT registration_deadline
            FROM events
            WHERE event_id = %s
        """, (event_id,))
        deadline = cursor.fetchone()[0]

        if deadline and deadline < datetime.now().date():
            return jsonify({
                "status": "error",
                "message": "Registration deadline has passed"
            }), 400

        cursor.execute("""
            INSERT INTO event_registrations (event_id, alumni_id)
            VALUES (%s, %s)
        """, (event_id, alumni_id))

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Successfully registered for the event"
        }), 201

    except mysql.connector.IntegrityError:
        if connection:
            connection.rollback()
        return jsonify({
            "status": "error",
            "message": "You are already registered or the alumni account is invalid"
        }), 409

    except Exception as e:
        if connection:
            connection.rollback()
        print("Event Registration Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to register for event"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()
# -----------------------------------------
# ALUMNI: GET MY EVENT REGISTRATIONS
# -----------------------------------------
@events_bp.route("/api/alumni/<int:alumni_id>/event-registrations", methods=["GET"])
def get_my_event_registrations(alumni_id):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT event_id
            FROM event_registrations
            WHERE alumni_id = %s
              AND status = 'Registered'
        """, (alumni_id,))

        rows = cursor.fetchall()
        event_ids = [row[0] for row in rows]

        return jsonify({
            "status": "success",
            "event_ids": event_ids,
            "count": len(event_ids)
        }), 200

    except Exception as e:
        print("Get Alumni Registrations Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to fetch registrations"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()

# -----------------------------------------
# ADMIN: VIEW EVENT REGISTRATIONS
# -----------------------------------------
@events_bp.route("/api/admin/events/<int:event_id>/registrations", methods=["GET"])
def get_event_registrations(event_id):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT
                er.registration_id,
                a.alumni_id,
                a.full_name,
                a.email,
                er.registered_at,
                er.status
            FROM event_registrations er
            JOIN alumni a ON er.alumni_id = a.alumni_id
            WHERE er.event_id = %s
            ORDER BY er.registered_at DESC
        """, (event_id,))

        rows = cursor.fetchall()
        registrations = []

        for row in rows:
            registrations.append({
                "registration_id": row[0],
                "alumni_id": row[1],
                "full_name": row[2],
                "email": row[3],
                "registered_at": (
                    row[4].strftime("%Y-%m-%d %H:%M")
                    if row[4] else ""
                ),
                "status": row[5]
            })

        return jsonify({
            "status": "success",
            "registrations": registrations,
            "count": len(registrations)
        }), 200

    except Exception as e:
        print("Event Registrations Error:", e)
        return jsonify({
            "status": "error",
            "message": "Unable to fetch registrations"
        }), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()
