# import mysql.connector
# import os
# from dotenv import load_dotenv

# # Load environment variables from .env
# load_dotenv()

# def get_db_connection():
#     return mysql.connector.connect(
#         host="localhost",
#         user="root",
#         password=os.environ.get("DB_PASSWORD"),
#         database="campus_connect"
#     )
import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()

def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME", "campus_connect"),
        ssl_disabled=False
    )