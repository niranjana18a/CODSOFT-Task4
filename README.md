🔢 CODSOFT Task 4 — Handwritten Digit Recognition AI

This project is part of the CODSOFT Artificial Intelligence Internship, focused on building a Machine Learning web application capable of recognizing handwritten digits (0–9).

Using the MNIST dataset, a trained neural network model predicts the digit drawn by the user on a canvas in real time.

🚀 Features

✍ Draw a digit in the browser canvas

🧠 Model analyzes the drawing

🔊 Displays prediction instantly

🖥 Built using Flask + TensorFlow

🧩 Fully interactive UI with HTML, CSS & JavaScript

🧠 Model Details
Component	Description
Dataset	MNIST (70,000 handwritten digit images)
Type	Neural Network (Sequential Model)
Framework	TensorFlow / Keras
Training Epochs	5
Accuracy	~97–98%

📁 Project Structure
CODSOFT-Task4/
│
├── app.py                 → Flask backend
├── model.h5               → Trained MNIST model
├── train_model.py         → Code to train the model
│
├── templates/
│   └── index.html         → Webpage UI
│
└── static/
    ├── style.css          → Styling
    └── script.js          → Canvas drawing + fetch API

🛠 Technologies Used

Python

Flask

TensorFlow / Keras

MNIST Dataset

HTML, CSS, JavaScript

Pillow (Image processing)

🔮 Future Improvements

Deploy online (Render / HuggingFace Spaces)

Add voice output for prediction

Improve UI using Tailwind / Bootstrap

Add multiple digit recognition (sequence reading)

⭐ If you like this project, feel free to star the repo and explore future AI features!
#codsoft #AI #python #machinelearning #digitRecognition #flaskapp #neuralnetwork #MNIST #internship #portfolio
