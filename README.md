# Cervical Cancer Capstone

A student Flask demonstration for exploring cervical image uploads and a proposed time-lapse analysis workflow.

## Project Status

This repository is a prototype for learning and demonstration. The current prediction code uses placeholder preprocessing and selects a sample result from uploaded file names; it does not run a validated diagnostic model. The included model files and heatmaps do not establish clinical accuracy. Do not use this project to diagnose, screen, or make treatment decisions.

## Run the Demo

The Flask application is in `cervicalcancer/cervicalcancer/project2`.

```bash
cd cervicalcancer/cervicalcancer/project2
python3 -m venv /tmp/cervicalcancer-capstone-env
source /tmp/cervicalcancer-capstone-env/bin/activate
python -m pip install -r requirements.txt
python app.py
```

When `python app.py` is running, open [http://127.0.0.1:5000](http://127.0.0.1:5000) on the same computer. This is a local address, not a public website: it will not open for other people from GitHub, and it will stop responding when you stop the Flask server. Keep the terminal running while using the app. The upload form accepts image files and returns a demonstration result; uploaded files are saved in the app's `uploads` directory.

Use a Python version supported by the TensorFlow version available for your operating system. The checked-in `venv` was created on a specific machine and may not work on other computers; creating a fresh environment as above is recommended.

## Repository Contents

- `cervicalcancer/cervicalcancer/project2/`: Flask app, templates, static assets, model code, project documentation, and requirements.
- `cervicalcancer/cervicalcancer/dataset/`: image dataset organized into training and test folders.
- `cervicalcancer/cervicalcancer/uploads/` and `uploads/`: image files included with the project.
- `cervicalcancer/cervicalcancer/project2/venv/`: the original Python virtual environment, included as requested.

The project documentation describes a proposed CNN-LSTM workflow and acetowhite time-lapse analysis. See `cervicalcancer/cervicalcancer/project2/PROJECT_DOCUMENTATION.md` for that design overview.

## Dependencies

The Flask app lists its Python dependencies in `cervicalcancer/cervicalcancer/project2/requirements.txt`, including Flask, TensorFlow, OpenCV, NumPy, Pillow, and Werkzeug.
