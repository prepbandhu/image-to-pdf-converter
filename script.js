const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const fileList = document.getElementById('fileList');
const convertBtn = document.getElementById('convertBtn');
const status = document.getElementById('status');

let selectedFiles = [];

// Click to upload
uploadArea.addEventListener('click', () => {
    imageInput.click();
});

// File selection from input
imageInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

// Handle file selection
function handleFiles(files) {
    selectedFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/')
    );

    if (selectedFiles.length === 0) {
        showStatus('Please select image files (JPG, PNG, GIF, BMP, WebP, TIFF, etc.)', 'error');
        return;
    }

    updateFileList();
    convertBtn.disabled = false;
    status.textContent = '';
}

// Update file list display
function updateFileList() {
    fileList.innerHTML = '';
    selectedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <span>${file.name} (${(file.size / 1024).toFixed(2)} KB)</span>
            <button class="remove-btn" onclick="removeFile(${index})">Remove</button>
        `;
        fileList.appendChild(fileItem);
    });
}

// Remove file from selection
function removeFile(index) {
    selectedFiles.splice(index, 1);
    if (selectedFiles.length === 0) {
        convertBtn.disabled = true;
    }
    updateFileList();
}

// Convert to PDF
convertBtn.addEventListener('click', async () => {
    if (selectedFiles.length === 0) {
        showStatus('No images selected', 'error');
        return;
    }

    const formData = new FormData();
    selectedFiles.forEach(file => {
        formData.append('images', file);
    });

    convertBtn.classList.add('loading');
    convertBtn.disabled = true;
    showStatus('Converting images to PDF...', 'loading');

    try {
        const response = await fetch('/convert', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Conversion failed');
        }

        // Download the PDF
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'converted.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        showStatus('✓ PDF created and downloaded successfully!', 'success');
        selectedFiles = [];
        updateFileList();
        convertBtn.disabled = true;

    } catch (error) {
        console.error('Error:', error);
        showStatus('Error: ' + error.message, 'error');
    } finally {
        convertBtn.classList.remove('loading');
    }
});

// Show status message
function showStatus(message, type) {
    status.textContent = message;
    status.className = 'status ' + type;
}
