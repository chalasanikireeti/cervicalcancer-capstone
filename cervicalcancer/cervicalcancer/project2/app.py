from flask import Flask, render_template, request, jsonify
import os
from model.predictor import predict_diagnosis
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024 # 16MB max upload

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if 'files[]' not in request.files:
        return jsonify({"error": "No files provided"}), 400
        
    files = request.files.getlist('files[]')
    
    saved_paths = []
    for file in files:
        if file.filename == '':
            continue
        filename = secure_filename(file.filename)
        save_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(save_path)
        saved_paths.append(save_path)
    
    if len(saved_paths) == 0:
        return jsonify({"error": "No valid files selected"}), 400

    # Call the (Mock) Model with actual file paths
    result = predict_diagnosis(saved_paths)
    
    # Cleanup: (Usually we delete files after processing in a demo)
    # for path in saved_paths: os.remove(path)

    
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
