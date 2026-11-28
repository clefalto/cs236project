import os
import psycopg2
from flask import Flask

app = Flask(__name__)

@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"

@app.route("/test-db")
def test_db():
    with psycopg2.connect("postgresql://user:password@localhost:5432/threeoneone") as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            version = cur.fetchone()
    return f"Connected to: {version[0]}"