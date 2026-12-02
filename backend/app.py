
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

app = Flask(__name__)
CORS(app)

# Load trained ML model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "..", "ml-model", "model")

model = joblib.load(
    os.path.join(MODEL_DIR, "chatbot_model.pkl")
)

responses = joblib.load(
    os.path.join(MODEL_DIR, "responses.pkl")
)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Healthcare ML Chatbot API is running"
    })


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({
            "error": "Please enter a message"
        }), 400

    # Predict intent
    probabilities = model.predict_proba([user_message])[0]

    best_index = probabilities.argmax()
    confidence = float(probabilities[best_index])

    intent = model.classes_[best_index]

    # Reject uncertain predictions
    if confidence < 0.20:
        return jsonify({
            "intent": "unknown",
            "confidence": round(confidence, 3),
            "response": (
                "I'm not sure I understood that. "
                "Could you rephrase your question?"
            )
        })

    # Retrieve predefined response
    response = responses[intent]

    return jsonify({
        "intent": intent,
        "confidence": round(confidence, 3),
        "response": response
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
