# Handwritten digits from scratch

A NumPy implementation of a neural network that learns to recognize handwritten digits from 28 × 28 grayscale images.

**[▶ Try the live demo](https://angks.github.io/Neural-Network-from-Scratch/)**

Open [script.ipynb](script.ipynb) in Jupyter with NumPy, pandas and Matplotlib installed. Run it from the repository root so the notebook can find `data/train.csv`.

The notebook shuffles the labeled rows and reserves 1,000 for validation. Each of the 41,000 training images becomes a vector of 784 intensities. A hidden layer of ten ReLU units feeds ten softmax outputs, one per digit. Follow the forward pass, backpropagation and gradient updates in sequence.

[Video tutorial](https://www.youtube.com/watch?v=w8yWXqWQYmU) · [Kaggle Digit Recognizer data](https://www.kaggle.com/c/digit-recognizer/data)

## Browser demo

Download or clone this repository and open [web/index.html](web/index.html) in a browser. The demo runs locally without a build step.

Draw a single digit to see the ten output probabilities. This demo uses a separately trained scikit-learn MLPClassifier with the same 784 → 10 → 10 layout, trained on the first 41,000 examples with random seed 42 and 35 epochs. The exported weights live in web/model.js. Drawings stay on your device.
