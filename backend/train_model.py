"""
Train a skin disease classification model using the HAM10000 dataset.
Uses MobileNetV2 with transfer learning for efficient training.

Usage:
    python train_model.py

The trained model will be saved to ./model/skin_disease_model.h5
"""

import os
import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from sklearn.model_selection import train_test_split
from PIL import Image

# Configuration
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 25
DISEASE_CLASSES = ["akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"]
NUM_CLASSES = len(DISEASE_CLASSES)
MODEL_DIR = os.path.join(os.path.dirname(__file__), "model")
MODEL_PATH = os.path.join(MODEL_DIR, "skin_disease_model.h5")


def download_dataset():
    """Download HAM10000 dataset using kagglehub."""
    import kagglehub
    print("Downloading HAM10000 dataset...")
    path = kagglehub.dataset_download("kmader/skin-cancer-mnist-ham10000")
    print(f"Dataset downloaded to: {path}")
    return path


def load_and_preprocess_data(dataset_path):
    """Load images and labels from the HAM10000 dataset."""
    # Find the metadata CSV
    metadata_file = None
    for root, dirs, files in os.walk(dataset_path):
        for f in files:
            if f == "HAM10000_metadata.csv" or f == "HAM10000_metadata":
                metadata_file = os.path.join(root, f)
                break
        if metadata_file:
            break

    if not metadata_file:
        # Try common alternate name
        for root, dirs, files in os.walk(dataset_path):
            for f in files:
                if "metadata" in f.lower() and f.endswith(".csv"):
                    metadata_file = os.path.join(root, f)
                    break
            if metadata_file:
                break

    if not metadata_file:
        raise FileNotFoundError(
            f"Could not find HAM10000_metadata.csv in {dataset_path}. "
            "Please ensure the dataset is properly downloaded."
        )

    print(f"Loading metadata from: {metadata_file}")
    df = pd.read_csv(metadata_file)
    print(f"Total samples in metadata: {len(df)}")
    print(f"Class distribution:\n{df['dx'].value_counts()}")

    # Find all image directories
    image_dirs = []
    for root, dirs, files in os.walk(dataset_path):
        for f in files:
            if f.endswith((".jpg", ".png", ".jpeg")):
                image_dirs.append(root)
                break

    print(f"Found image directories: {image_dirs}")

    # Build image path lookup
    image_paths = {}
    for img_dir in image_dirs:
        for f in os.listdir(img_dir):
            if f.endswith((".jpg", ".png", ".jpeg")):
                name = os.path.splitext(f)[0]
                image_paths[name] = os.path.join(img_dir, f)

    print(f"Found {len(image_paths)} images on disk")

    # Load and preprocess images
    images = []
    labels = []
    skipped = 0

    for _, row in df.iterrows():
        image_id = row["image_id"]
        label = row["dx"]

        if label not in DISEASE_CLASSES:
            skipped += 1
            continue

        if image_id not in image_paths:
            skipped += 1
            continue

        try:
            img = Image.open(image_paths[image_id]).convert("RGB")
            img = img.resize(IMG_SIZE)
            img_array = np.array(img, dtype=np.float32) / 255.0
            images.append(img_array)
            labels.append(DISEASE_CLASSES.index(label))
        except Exception as e:
            print(f"Error loading {image_id}: {e}")
            skipped += 1

    print(f"Loaded {len(images)} images, skipped {skipped}")

    X = np.array(images)
    y = tf.keras.utils.to_categorical(np.array(labels), NUM_CLASSES)

    return X, y


def build_model():
    """Build a MobileNetV2-based transfer learning model."""
    base_model = MobileNetV2(
        weights="imagenet",
        include_top=False,
        input_shape=(IMG_SIZE[0], IMG_SIZE[1], 3),
    )

    # Freeze base model layers initially
    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dense(256, activation="relu")(x)
    x = Dropout(0.5)(x)
    x = Dense(128, activation="relu")(x)
    x = Dropout(0.3)(x)
    predictions = Dense(NUM_CLASSES, activation="softmax")(x)

    model = Model(inputs=base_model.input, outputs=predictions)
    return model, base_model


def train():
    """Main training pipeline."""
    # Download dataset
    dataset_path = download_dataset()

    # Load data
    print("\nLoading and preprocessing data...")
    X, y = load_and_preprocess_data(dataset_path)

    # Split data
    X_train, X_val, y_train, y_val = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y.argmax(axis=1)
    )
    print(f"\nTraining samples: {len(X_train)}, Validation samples: {len(X_val)}")

    # Data augmentation for training
    datagen = ImageDataGenerator(
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        horizontal_flip=True,
        vertical_flip=True,
        zoom_range=0.2,
        fill_mode="nearest",
    )

    # Build model
    print("\nBuilding model...")
    model, base_model = build_model()

    model.compile(
        optimizer=Adam(learning_rate=1e-3),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )

    # Create model directory
    os.makedirs(MODEL_DIR, exist_ok=True)

    # Callbacks
    callbacks = [
        EarlyStopping(patience=5, restore_best_weights=True, monitor="val_accuracy"),
        ReduceLROnPlateau(factor=0.5, patience=3, monitor="val_loss"),
        ModelCheckpoint(MODEL_PATH, save_best_only=True, monitor="val_accuracy"),
    ]

    # Phase 1: Train only the top layers
    print("\n--- Phase 1: Training top layers ---")
    model.fit(
        datagen.flow(X_train, y_train, batch_size=BATCH_SIZE),
        validation_data=(X_val, y_val),
        epochs=10,
        callbacks=callbacks,
    )

    # Phase 2: Fine-tune the last few layers of the base model
    print("\n--- Phase 2: Fine-tuning base model ---")
    base_model.trainable = True
    # Freeze all layers except the last 30
    for layer in base_model.layers[:-30]:
        layer.trainable = False

    model.compile(
        optimizer=Adam(learning_rate=1e-4),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )

    model.fit(
        datagen.flow(X_train, y_train, batch_size=BATCH_SIZE),
        validation_data=(X_val, y_val),
        epochs=EPOCHS,
        callbacks=callbacks,
    )

    # Evaluate
    print("\n--- Final Evaluation ---")
    val_loss, val_accuracy = model.evaluate(X_val, y_val, verbose=0)
    print(f"Validation Loss: {val_loss:.4f}")
    print(f"Validation Accuracy: {val_accuracy:.4f}")

    # Save final model
    model.save(MODEL_PATH)
    print(f"\nModel saved to {MODEL_PATH}")
    print("You can now start the Flask server with: python app.py")


if __name__ == "__main__":
    train()
