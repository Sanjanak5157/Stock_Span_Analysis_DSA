from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__, static_folder="../frontend", static_url_path="")
CORS(app)

# Stock span logic
def calculate_stock_span(prices):
    span = [0] * len(prices)
    stack = []
    for i in range(len(prices)):
        while stack and prices[stack[-1]] <= prices[i]:
            stack.pop()
        span[i] = i + 1 if not stack else (i - stack[-1])
        stack.append(i)
    return span

@app.route("/calculate", methods=["POST"])
def calculate():
    data = request.json
    prices = data.get("prices", [])
    result = calculate_stock_span(prices)
    return jsonify({"spans": result})

# Serve index.html at "/"
@app.route("/")
def index():
    return send_from_directory(app.static_folder, "index.html")

if __name__ == "__main__":
    app.run(debug=True)
