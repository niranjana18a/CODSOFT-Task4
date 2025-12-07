from flask import Flask, render_template, request, jsonify
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image
import base64
import re
from io import BytesIO   # Fix added

app = Flask(__name__)

# Load trained model
model = load_model("model.h5")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    # Get base64 image from frontend
    data = request.json["image"]
    image_data = re.sub("^data:image/png;base64,", "", data)

    # Decode image
    img = Image.open(BytesIO(base64.b64decode(image_data))).convert("L")
    img = img.resize((28, 28))

    # Convert image for model
    img = np.array(img)
    img = img / 255.0
    img = img.reshape(1, 28, 28)

    # Predict
    prediction = np.argmax(model.predict(img))

    return jsonify({"prediction": int(prediction)})


if __name__ == "__main__":
    app.run(debug=True)
