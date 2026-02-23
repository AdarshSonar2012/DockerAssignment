from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/process', methods=['POST'])
def process():
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")

    return f"Hello {name}, your email is {email}. Data received in Flask backend!"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)