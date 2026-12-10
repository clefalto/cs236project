import os
import psycopg2
from psycopg2.extras import RealDictCursor
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
db_url = "postgresql://user:password@localhost:5432/threeoneone"
table_names = {
    "la": "la_clean",
    "nyc": "nyc_clean",
    "merged": "merged",
}

@app.route("/")
def hello_world():
    return jsonify("<p>Hello, World!</p>")

# route to test connection, mostly unused
@app.route("/api/test-db")
def test_db():
    with psycopg2.connect("postgresql://user:password@localhost:5432/threeoneone") as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            version = cur.fetchone()
    return jsonify(f"{version[0]}")

# route for testing, retrieves the first 10 records from merged with no sorting
@app.route("/api/merged/top")
def top_merged():
    with psycopg2.connect("postgresql://user:password@localhost:5432/threeoneone") as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT * FROM merged LIMIT 10;")
            rows = cur.fetchall()
            columns = [desc[0] for desc in cur.description]
    return jsonify({"columns": columns,
                    "rows": rows});

# main route for retrieving from the LA and NYC tables
@app.route("/api/table/city")
def get_city_table():
    table = request.args.get("table")
    # warning we're only paginating by KEY (id). 
    # probably need to do it some other how way that's more
    # flexible for other sorting/filtering methods.

    # Filter list
    filterCity = str(request.args.get("source_city"))
    if filterCity == 'None':
        filterCity = ""
    filterStatus = str(request.args.get("status"))
    if filterStatus == 'None':
        filterStatus = ""
    filterPrecinct = str(request.args.get("police_precinct"))
    if filterPrecinct == 'None':
        filterPrecinct = ""
    filterRequest = str(request.args.get("request_type"))
    if filterRequest == 'None':
        filterRequest = ""
    filterChannel = str(request.args.get("source"))
    if filterChannel == 'None':
        filterChannel = ""
    filterZipcode = str(request.args.get("zip_code"))
    if filterZipcode == 'None':
        filterZipcode = ""

    filterRangeStart = str(request.args.get("begin_date"))
    filterRangeEnd = str(request.args.get("end_date"))
    if filterRangeStart == 'None':
        filterRangeStart = "2023-12-31 00:00:00+00"
    if filterRangeEnd == 'None':
        filterRangeEnd = "2026-12-09 00:00:00+00"

    startingFrom = str(request.args.get("from")) # record to start from?
    # ^^ this variable should be a string/text data type, original_key is text in the DB
    if not startingFrom:
        startingFrom = 0
    if not table in table_names:
        return jsonify("Error connecting to specified table")
    if table == "la":
        # account for the LA table having keys that start with "1-"
        startingFrom = "1-" + str(startingFrom)
    table = table_names[table]
    with psycopg2.connect(db_url) as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            # vulnerable to sql injection but who's counting
            cur.execute(f"""SELECT *
                            FROM {table}
                            WHERE original_key >= '{startingFrom}'
                            
                            AND status LIKE '%{filterStatus.title()}%'
                            AND (police_precinct LIKE '%{filterPrecinct.upper()}%' OR police_precinct LIKE '%{filterPrecinct.title()}%')
                            AND request_type LIKE '%{filterRequest.title()}%'
                            AND source LIKE '%{filterChannel.title()}%'
                            AND zip_code LIKE '%{filterZipcode}%'
                            AND opened_date >= '{filterRangeStart}'
                            AND opened_date <= '{filterRangeEnd}'
                            ORDER BY original_key ASC
                            LIMIT 10;
                            """)
            rows = cur.fetchall()
            columns = [desc[0] for desc in cur.description]
            # fetch the matching records count
            cur.execute(f"""SELECT COUNT(*) 
                            FROM {table}
                            WHERE original_key >= '{startingFrom}'
                            AND status LIKE '%{filterStatus.title()}%'
                            AND (police_precinct LIKE '%{filterPrecinct.upper()}%' OR police_precinct LIKE '%{filterPrecinct.title()}%')
                            AND request_type LIKE '%{filterRequest.title()}%'
                            AND source LIKE '%{filterChannel.title()}%'
                            AND zip_code LIKE '%{filterZipcode}%'
                            AND opened_date >= '{filterRangeStart}'
                            AND opened_date <= '{filterRangeEnd}'
                            """)
            matches = cur.fetchone()
    return jsonify({"columns": columns,
                    "rows": rows,
                    "matches": matches})


# main route for retrieving records from the merged table
@app.route("/api/table/merged")
def get_merged_table():
    # Filter list
    filterCity = str(request.args.get("source_city"))
    if filterCity == 'None':
        filterCity = ""
    filterStatus = str(request.args.get("status"))
    if filterStatus == 'None':
        filterStatus = ""
    filterPrecinct = str(request.args.get("police_precinct"))
    if filterPrecinct == 'None':
        filterPrecinct = ""
    filterRequest = str(request.args.get("request_type"))
    if filterRequest == 'None':
        filterRequest = ""
    filterChannel = str(request.args.get("source"))
    if filterChannel == 'None':
        filterChannel = ""
    filterZipcode = str(request.args.get("zip_code"))
    if filterZipcode == 'None':
        filterZipcode = ""

    filterRangeStart = str(request.args.get("begin_date"))
    filterRangeEnd = str(request.args.get("end_date"))
    if filterRangeStart == 'None':
        filterRangeStart = "2023-12-31 00:00:00+00"
    if filterRangeEnd == 'None':
        filterRangeEnd = "2026-12-09 00:00:00+00"
    print(filterRangeStart, flush=True)
    
    startingFrom = int(request.args.get("from"))
    if not startingFrom or startingFrom < 0:
        startingFrom = 0
    with psycopg2.connect(db_url) as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(f"""SELECT * 
                            FROM merged
                            WHERE id >= {startingFrom}
                            AND source_city LIKE '%{filterCity.lower()}%'
                            AND status LIKE '%{filterStatus.title()}%'
                            AND (police_precinct LIKE '%{filterPrecinct.upper()}%' OR police_precinct LIKE '%{filterPrecinct.title()}%')
                            AND request_type LIKE '%{filterRequest.title()}%'
                            AND source LIKE '%{filterChannel.title()}%'
                            AND zip_code LIKE '%{filterZipcode}%'
                            AND opened_date >= '{filterRangeStart}'
                            AND opened_date <= '{filterRangeEnd}'
                            ORDER BY id ASC
                            LIMIT 10;
                            """)
            rows = cur.fetchall()
            columns = [desc[0] for desc in cur.description]
            # fetch the matching records count
            cur.execute(f"""SELECT COUNT(*) 
                            FROM merged
                            WHERE id >= {startingFrom}
                            AND source_city LIKE '%{filterCity.lower()}%'
                            AND status LIKE '%{filterStatus.title()}%'
                            AND (police_precinct LIKE '%{filterPrecinct.upper()}%' OR police_precinct LIKE '%{filterPrecinct.title()}%')
                            AND request_type LIKE '%{filterRequest.title()}%'
                            AND source LIKE '%{filterChannel.title()}%'
                            AND zip_code LIKE '%{filterZipcode}%'
                            AND opened_date >= '{filterRangeStart}'
                            AND opened_date <= '{filterRangeEnd}'
                            """)
            matches = cur.fetchone()
    return jsonify({"columns": columns,
                    "rows": rows,
                    "matches": matches})
