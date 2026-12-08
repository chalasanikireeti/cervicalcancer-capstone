import tensorflow as tf
from tensorflow.keras.models import Sequential, Model
from tensorflow.keras.layers import Dense, LSTM, TimeDistributed, Flatten, Dropout, Input, GlobalAveragePooling2D
from tensorflow.keras.applications import ResNet50

def build_model(seq_length=20, img_height=224, img_width=224):
    """
    Builds a CNN-LSTM model for Cervical Cancer Diagnosis.
    
    Architecture:
    1. Base CNN (ResNet50) - Pretrained on ImageNet, frozen mostly.
    2. TimeDistributed Layer - Applies CNN to every frame in the sequence.
    3. LSTM Layer - Learns temporal dynamics of acetowhite reaction.
    4. Classification Layer - Predicts Normal, CIN-1, CIN-2, CIN-3, Cancer.
    """
    
    # Define input shape: (Batch_Size, Sequence_Length, Height, Width, Channels)
    input_shape = (seq_length, img_height, img_width, 3)
    
    # --- Step 1: Feature Extraction (CNN) ---
    # We use ResNet50 without the top fully connected layers
    cnn_base = ResNet50(weights='imagenet', include_top=False, input_shape=(img_height, img_width, 3))
    
    # Freeze the base layers to keep pretrained features
    for layer in cnn_base.layers:
        layer.trainable = False
        
    # Create the feature extractor block
    cnn_out = GlobalAveragePooling2D()(cnn_base.output)
    cnn_model = Model(inputs=cnn_base.input, outputs=cnn_out)
    
    # --- Step 2: Temporal Learning (TimeDistributed + LSTM) ---
    model = Sequential()
    
    # Input Layer
    model.add(Input(shape=input_shape))
    
    # TimeDistributed Wrapper: Applies cnn_model to each of the 20 frames independently
    model.add(TimeDistributed(cnn_model))
    
    # LSTM Layers
    model.add(LSTM(64, return_sequences=False)) # 64 units, simple for student project
    model.add(Dropout(0.5)) # Regularization
    
    # --- Step 3: Classification ---
    model.add(Dense(32, activation='relu'))
    model.add(Dense(5, activation='softmax')) # 5 Classes: Normal, CIN-1, CIN-2, CIN-3, Cancer
    
    return model

if __name__ == "__main__":
    model = build_model()
    model.summary()
