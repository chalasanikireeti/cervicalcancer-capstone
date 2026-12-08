document.addEventListener('DOMContentLoaded', () => {
    // 1. Elements
    const fileInput = document.getElementById('file-input');
    const fileList = document.getElementById('file-list');
    const analyzeBtn = document.getElementById('analyze-btn');
    const loader = document.getElementById('loader');
    const uploadArea = document.getElementById('upload-area');
    const resultsArea = document.getElementById('results');
    const uploadBoxTrigger = document.getElementById('upload-box-trigger');
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const loaderText = loader ? loader.querySelector('p') : null;

    // 2. State
    let selectedFiles = [];
    const statusMessages = [
        "Step 1: Collected 10–30 Sequence Frames...",
        "Step 2: Preprocessing (Resizing 224x224 & Denoising)...",
        "Step 3: CNN (ResNet50) Feature Extraction...",
        "Step 4: LSTM Learning Temporal Acetowhite Changes...",
        "Step 5: Classification via Softmax Layer...",
        "Step 6: Generating Grad-CAM Localization Heatmaps..."
    ];

    // 3. Navigation Interactions
    const navItems = document.querySelectorAll('.nav-links li');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            const text = item.innerText.trim().toLowerCase();
            if (!text.includes('diagnosis')) {
                alert(`The '${item.innerText.trim()}' module is not available in this demo version.`);
            }
        });
    });

    // 4. File Selection handling (One-by-one or Batch)
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const newFiles = Array.from(e.target.files);
            // Append new files to the sequence instead of replacing
            selectedFiles = [...selectedFiles, ...newFiles];
            // Reset input so the same file can be added again if needed
            fileInput.value = '';
            updateUI();
        });
    }

    function updateUI() {
        if (selectedFiles.length > 0) {
            fileList.innerHTML = `
                <div class="file-status">
                    <p><i class="fa-solid fa-check-circle"></i> ${selectedFiles.length} Frames in Sequence</p>
                    <button id="clear-files" class="text-btn">Clear All</button>
                </div>
                <div class="file-grid-mini">
                    ${selectedFiles.slice(-5).map(f => `<span>${f.name.substring(0, 10)}...</span>`).join('')}
                    ${selectedFiles.length > 5 ? `<span>+ ${selectedFiles.length - 5} more</span>` : ''}
                </div>
                <div class="add-more-hint">
                    <i class="fa-solid fa-plus-circle"></i> Click upload box to add more frames one-by-one
                </div>
            `;

            document.getElementById('clear-files').addEventListener('click', (e) => {
                e.stopPropagation();
                selectedFiles = [];
                updateUI();
            });

            analyzeBtn.disabled = false;
            analyzeBtn.style.opacity = '1';
            analyzeBtn.style.cursor = 'pointer';
            analyzeBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> Analyze ${selectedFiles.length} Frame Sequence`;
        } else {
            fileList.innerHTML = '';
            analyzeBtn.disabled = true;
            analyzeBtn.style.opacity = '0.5';
            analyzeBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> Analyze Sequence`;
        }
    }

    // 5. Analysis Logic
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', async () => {
            if (selectedFiles.length === 0) return;

            // UI Transitions
            uploadArea.style.opacity = '0.5';
            analyzeBtn.disabled = true;
            if (resultsPlaceholder) resultsPlaceholder.classList.add('hidden');
            resultsArea.classList.add('hidden');
            loader.classList.remove('hidden');

            // Status message rotation
            let msgIdx = 0;
            const msgInterval = setInterval(() => {
                if (loaderText && msgIdx < statusMessages.length) {
                    loaderText.innerText = statusMessages[msgIdx];
                    msgIdx++;
                }
            }, 600);

            // Prepare Data
            const formData = new FormData();
            selectedFiles.forEach(file => formData.append('files[]', file));

            try {
                const response = await fetch('/predict', {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) throw new Error("Server communication failed.");

                const data = await response.json();

                // Check for Validation Error (Requirement 2: Accurate & Reliable)
                if (data.error) {
                    clearInterval(msgInterval);
                    loader.classList.add('hidden');
                    uploadArea.style.opacity = '1';
                    analyzeBtn.disabled = false;
                    analyzeBtn.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Re-upload Correct Data`;

                    alert(`AI SECURITY FILTER: ${data.message}`);
                    return;
                }

                // Update Results
                const riskEl = document.getElementById('res-risk');
                riskEl.innerText = data.risk_level;

                // Color code risk
                if (data.risk_level.toLowerCase().includes("high") || data.risk_level.toLowerCase().includes("critical")) {
                    riskEl.style.color = "#ef4444";
                } else if (data.risk_level.toLowerCase().includes("medium")) {
                    riskEl.style.color = "#f59e0b";
                } else {
                    riskEl.style.color = "#22c55e";
                }

                document.getElementById('res-stage').innerText = data.stage;
                document.getElementById('res-conf').innerText = data.confidence + "%";
                document.getElementById('res-note').innerText = data.clinical_note;

                // Show Step Completion Badges
                const badgeContainer = document.getElementById('step-badges');
                badgeContainer.innerHTML = '';
                data.steps_completed.forEach(step => {
                    const badge = document.createElement('span');
                    badge.className = 'step-badge';
                    badge.innerHTML = `<i class="fa-solid fa-check"></i> ${step}`;
                    badgeContainer.appendChild(badge);
                });

                document.getElementById('res-heatmap').src = data.heatmap_url + "?t=" + Date.now();

                // Show Results
                setTimeout(() => {
                    clearInterval(msgInterval);
                    loader.classList.add('hidden');
                    resultsArea.classList.remove('hidden');
                    uploadArea.style.opacity = '1';
                    analyzeBtn.disabled = false;
                    analyzeBtn.innerHTML = `<i class="fa-solid fa-rotate-right"></i> Run Another Batch`;
                    resultsArea.scrollIntoView({ behavior: 'smooth' });
                }, 3000);

            } catch (error) {
                clearInterval(msgInterval);
                console.error('Error:', error);
                alert('Analysis failed: ' + error.message);
                loader.classList.add('hidden');
                analyzeBtn.disabled = false;
                uploadArea.style.opacity = '1';
            }
        });
    }

    // 6. Box Click Trigger
    if (uploadBoxTrigger && fileInput) {
        uploadBoxTrigger.addEventListener('click', (e) => {
            if (e.target !== fileInput) fileInput.click();
        });
    }
});
