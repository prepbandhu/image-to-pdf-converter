const express = require('express');
const multer = require('multer');
const PDFDocument = require('pdfkit');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const app = express();

// Configure multer for large file uploads
const upload = multer({ 
  dest: 'uploads/',
  limits: {
    fileSize: 500 * 1024 * 1024  // 500MB per file
  }
});

// Increase timeout for large file processing
app.use((req, res, next) => {
  req.setTimeout(1200000);  // 20 minutes
  res.setTimeout(1200000);
  next();
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.use(express.static('.'));

// Upload and convert images to PDF
app.post('/convert', upload.array('images'), async (req, res) => {
  let uploadedFiles = [];
  let pdfFile = null;
  
  try {
    console.log('Conversion request received');
    console.log('Files:', req.files ? req.files.length : 0);
    
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }

    uploadedFiles = req.files;
    const filename = `output-${Date.now()}.pdf`;
    pdfFile = path.join('uploads', filename);
    
    console.log(`Creating PDF: ${pdfFile}`);
    console.log(`Total images to process: ${uploadedFiles.length}`);

    // Create PDF document
    const doc = new PDFDocument({ 
      bufferPages: false,
      margin: 0
    });
    
    const writeStream = fs.createWriteStream(pdfFile);
    
    // Promisify the streams
    const pdfPromise = new Promise((resolve, reject) => {
      // Handle write stream errors
      writeStream.on('error', (err) => {
        console.error('Write stream error:', err.message);
        reject(new Error(`Write stream error: ${err.message}`));
      });
      
      // Handle doc errors
      doc.on('error', (err) => {
        console.error('PDF document error:', err.message);
        reject(new Error(`PDF error: ${err.message}`));
      });
      
      // Pipe document to file
      doc.pipe(writeStream);
      
      // Process all images
      (async () => {
        try {
          for (let i = 0; i < uploadedFiles.length; i++) {
            const file = uploadedFiles[i];
            console.log(`Processing image ${i + 1}/${uploadedFiles.length}: ${file.originalname}`);
            
            try {
              // Add new page if not first image
              if (i > 0) {
                doc.addPage();
              }
              
              // Get image metadata for proper sizing
              const metadata = await sharp(file.path).metadata();
              console.log(`  Image format: ${metadata.format}, dimensions: ${metadata.width}x${metadata.height}`);
              
              // Calculate proper scale for PDF (standard 8.5x11 inches = 612x792 points)
              const maxWidth = 550;
              const maxHeight = 750;
              let imgWidth = maxWidth;
              let imgHeight = Math.round((maxWidth * metadata.height) / metadata.width);
              
              if (imgHeight > maxHeight) {
                imgHeight = maxHeight;
                imgWidth = Math.round((maxHeight * metadata.width) / metadata.height);
              }
              
              console.log(`  Scaled to: ${imgWidth}x${imgHeight}`);
              
              // Add image to PDF with calculated dimensions
              doc.image(file.path, {
                width: imgWidth,
                height: imgHeight,
                align: 'center',
                valign: 'top'
              });
              
              console.log(`  ✓ Added image ${i + 1} to PDF`);
              
            } catch (err) {
              console.error(`  ✗ Error with image ${i + 1}: ${err.message}`);
              throw err;
            }
          }
          
          // Finish the document
          doc.end();
          console.log('Document ended, waiting for write stream...');
          
        } catch (err) {
          console.error('Error processing images:', err.message);
          doc.end();
          reject(err);
        }
      })();
      
      // Wait for write stream to finish
      writeStream.on('finish', () => {
        console.log('Write stream finished');
        resolve();
      });
    });

    // Wait for PDF generation to complete
    await pdfPromise;
    
    // Verify file exists and has size
    await new Promise(resolve => setTimeout(resolve, 100));
    
    if (!fs.existsSync(pdfFile)) {
      throw new Error('PDF file was not created on disk');
    }
    
    const stats = fs.statSync(pdfFile);
    console.log(`PDF created successfully, size: ${stats.size} bytes`);
    
    if (stats.size === 0) {
      throw new Error('PDF file is empty');
    }

    // Send the file
    console.log('Sending PDF to client...');
    
    res.download(pdfFile, 'converted.pdf', (downloadErr) => {
      if (downloadErr) {
        console.error('Download error:', downloadErr.message);
      } else {
        console.log('PDF sent successfully to client');
      }

      // Clean up files after download completes
      setTimeout(() => {
        let cleanupCount = 0;
        
        uploadedFiles.forEach(file => {
          try {
            if (fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
              cleanupCount++;
            }
          } catch (e) {
            console.error(`Failed to delete upload: ${file.path}`, e.message);
          }
        });
        
        try {
          if (fs.existsSync(pdfFile)) {
            fs.unlinkSync(pdfFile);
            console.log(`Cleaned up: ${cleanupCount} uploads + PDF`);
          }
        } catch (e) {
          console.error('Failed to delete PDF:', e.message);
        }
      }, 200);
    });

  } catch (error) {
    console.error('❌ Conversion failed:', error.message);
    
    // Clean up on error
    uploadedFiles.forEach(file => {
      try {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      } catch (e) {
        console.error('Cleanup error:', e.message);
      }
    });

    if (pdfFile && fs.existsSync(pdfFile)) {
      try {
        fs.unlinkSync(pdfFile);
      } catch (e) {
        console.error('PDF cleanup error:', e.message);
      }
    }

    res.status(500).json({ 
      error: `Conversion failed: ${error.message}`,
      details: 'Check server logs for more information'
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
