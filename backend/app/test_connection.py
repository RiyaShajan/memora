
from sqlalchemy import text
from app.database import engine


def test_connection():
    try:
        with engine.connect() as connection:

            result = connection.execute(
                text("SELECT current_database(), current_user")
            ).one()

            print("Database connection successful!")
            print(f"Database: {result[0]}")
            print(f"Connected user: {result[1]}")

    except Exception as error:
        print("Database connection failed!")
        print(error)
        raise


if __name__ == "__main__":
    test_connection()
