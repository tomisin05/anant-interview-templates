from flask import Flask, jsonify
from datetime import datetime

app = Flask(__name__)

visit_count = 0
last_visit = None

@app.route('/visits', methods=['GET'])
def get_visits():
    return jsonify({
        'visits': visit_count,
        'lastVisit': last_visit
    })

@app.route('/visits', methods=['POST'])
def increment_visits():
    global visit_count, last_visit
    visit_count += 1
    last_visit = datetime.utcnow().isoformat() + 'Z'
    return jsonify({
        'visits': visit_count,
        'lastVisit': last_visit
    })

@app.route('/visits', methods=['DELETE'])
def reset_visits():
    global visit_count, last_visit
    visit_count = 0
    last_visit = None
    return jsonify({
        'visits': visit_count
    })

if __name__ == '__main__':
    app.run(debug=True, port=3000)