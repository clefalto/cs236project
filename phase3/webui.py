import os
import psycopg2
from psycopg2.extras import RealDictCursor
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"

@app.route("/api/test-db")
def test_db():
    with psycopg2.connect("postgresql://user:password@localhost:5432/threeoneone") as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            version = cur.fetchone()
    return f"Connected to: {version[0]}"

@app.route("/api/merged/top")
def top_merged():
    with psycopg2.connect("postgresql://user:password@localhost:5432/threeoneone") as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT * FROM merged LIMIT 10;")
            rows = cur.fetchall()
    return jsonify(rows);