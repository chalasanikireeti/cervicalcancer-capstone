import numpy as np
import cv2
import os

def create_medical_heatmaps():
    base_path = "static/images"
    os.makedirs(base_path, exist_ok=True)
    
    # Define output stages
    stages = ["Normal", "CIN-1", "CIN-2", "CIN-3", "Cancer"]
    
    # Variations for positions (x, y, radius, intensity)
    variations = [
        (200, 200, 0, 0),      # Normal (No lesion)
        (180, 160, 20, 150),   # CIN-1 (Small spot)
        (230, 210, 35, 200),   # CIN-2 (Medium spot)
        (170, 230, 45, 230),   # CIN-3 (Large spot)
        (200, 200, 60, 255)    # Cancer (Heavy distribution)
    ]

    for i, stage in enumerate(stages):
        # 1. Create a cervix base (pinkish/flesh tone)
        img = np.zeros((400, 400, 3), dtype=np.uint8)
        img[:] = (180, 180, 230) # Soft tissue pink
        cv2.circle(img, (200, 200), 150, (150, 150, 220), -1) # Darker cervix
        cv2.circle(img, (200, 200), 20, (100, 100, 180), -1) # Os (center)

        # 2. Create heatmap overlay
        heatmap_overlay = np.zeros((400, 400), dtype=np.uint8)
        x, y, r, intensity = variations[i]
        
        if r > 0:
            cv2.circle(heatmap_overlay, (x, y), r, (intensity), -1)
            # Add some randomness/texture to the spot
            for _ in range(5):
                rx = x + np.random.randint(-20, 20)
                ry = y + np.random.randint(-20, 20)
                cv2.circle(heatmap_overlay, (rx, ry), r//2, (intensity-30), -1)
            
            heatmap_overlay = cv2.GaussianBlur(heatmap_overlay, (71, 71), 0)
        
        # 3. Apply Jet Colormap
        heatmap_color = cv2.applyColorMap(heatmap_overlay, cv2.COLORMAP_JET)
        
        # 4. Blend
        # If normal, keep it mostly clean
        alpha = 0.4 if r > 0 else 0.1
        blended = cv2.addWeighted(img, 1-alpha, heatmap_color, alpha, 0)
        
        # 5. Save
        filename = f"heatmap_{stage.lower().replace('-', '')}.jpg"
        save_path = os.path.join(base_path, filename)
        cv2.imwrite(save_path, blended)
        print(f"Generated: {save_path}")

if __name__ == "__main__":
    create_medical_heatmaps()
