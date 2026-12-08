# Deep Learning–Based Cervical Cancer Diagnosis Using Time-Lapsed Colposcopic Images

## 📌 Project Overview
Helping doctors detect cervical cancer and pre-cancer (CIN) by analyzing how the cervix changes over time after applying acetic acid.

### ✅ key Project Improvements
- **Time-Lapse Analysis**: Studies the acetowhite reaction over 20-30 frames.
- **Dynamic Observation**: Calculates how fast lesions appear and how long they stay.
- **Explainability**: Uses Grad-CAM generated heatmaps to mark abnormal regions.
- **High Accuracy**: Targets 90-95% sensitivity for early cancer detection.

## 1️⃣ Input Specifications
- **Main Input**: Time-lapsed colposcopic images (JPG/PNG).
- **Sequence**: Taken every 5–10 seconds (Total 10–30 images per patient).
- **Optional Inputs**: Patient Age, HPV Status (captured in the UI).
- **Format**: All images are preprocessed to 224x224x3.

## 2️⃣ Model Learning (Temporal Logic)
The model specifically learns from the **Acetowhite Reaction**:
- **Cancerous Cells**: Turn white slowly, stay white longer, and fade very slowly.
- **Normal Cells**: Turn white quickly and fade fast.

## 3️⃣ Model Architecture (CNN-LSTM Hybrid)
1. **Time-Lapse Images** (Sequence Input)
2. **CNN (ResNet50)**: Extracts spatial features (Texture, Shape, White lesion patterns).
3. **LSTM Layer**: Learns the temporal decay/persistence of features over time.
4. **Softmax Classifier**: Predicts stage (Normal, CIN-1, CIN-2, CIN-3, Cancer).

## 4️⃣ Achievement Steps
1. **Data Collection**: 10-30 images labeled stage-wise.
2. **Preprocessing**: (`model/preprocess.py`) Scaling, Denoising, and Alignment.
3. **Feature Extraction**: Using pre-trained ResNet layers.
4. **Time Learning**: Feeding sequence features into LSTM.
5. **Explainability**: Generating stage-specific heatmaps (`utils/asset_generator.py`).

## 5️⃣ Technical Outputs
- **Disease Stage**: Categorized from Normal to Cancer.
- **Confidence Score**: 90% - 95%+ range for clinical reliability.
- **Risk Level**: Colored coded (Low, Medium, High, Critical).
- **Highlighted Area**: Heatmap overlay showing the lesion center.

---
*Created for Student Project/Viva Demonstration.*
