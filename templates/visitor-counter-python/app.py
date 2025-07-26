from flask import Flask, jsonify
from datetime import datetime

app = Flask(__name__)

# TODO: Initialize visit counter and last visit timestamp

@app.route('/visits', methods=['GET'])
def get_visits():
    # TODO: Return current visit count and last visit timestamp
    pass

@app.route('/visits', methods=['POST'])
def increment_visits():
    # TODO: Increment visit count and update timestamp
    # TODO: Return updated count and timestamp
    pass

@app.route('/visits', methods=['DELETE'])
def reset_visits():
    # TODO: Reset visit count and timestamp
    # TODO: Return reset count
    pass

if __name__ == '__main__':
    app.run(debug=True, port=3000)