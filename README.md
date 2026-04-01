# Image to PDF Converter

A high-performance, load-balanced web application that converts multiple images (JPG, PNG, GIF, BMP, WebP, TIFF, etc.) into a single PDF file.

## 🌟 Features

- ✅ **Multi-format Support** - JPG, PNG, GIF, BMP, WebP, TIFF, and more
- ✅ **Batch Conversion** - Convert unlimited images in one PDF
- ✅ **Load Balanced** - 4 parallel Node.js instances with nginx load balancer
- ✅ **High Performance** - Handles concurrent users with round-robin distribution
- ✅ **Responsive UI** - Drag & drop interface with real-time file list
- ✅ **Large File Support** - Up to 500MB per file with 20-minute timeout
- ✅ **Auto-scaling** - Automatic restart and process management with PM2
- ✅ **Production Ready** - Error handling, logging, and health checks

## 🏗️ Architecture

```
Users ──→ nginx (Load Balancer) ──→ 4 Node.js Instances (PM2)
                                       ├─ Port 3001
                                       ├─ Port 3002
                                       ├─ Port 3003
                                       └─ Port 3004
```

## 📋 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Image Processing**: Sharp, PDFKit
- **File Upload**: Multer
- **Load Balancing**: nginx
- **Process Manager**: PM2
- **Web Server**: nginx + Node.js

## 🚀 Local Setup

### Prerequisites
- Node.js 14+ 
- npm or yarn
- nginx Windows binary
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/image-to-pdf-converter.git
   cd image-to-pdf-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install PM2 globally**
   ```bash
   npm install -g pm2
   ```

4. **Create logs directory**
   ```bash
   mkdir logs
   ```

5. **Start the application**
   ```bash
   pm2 start ecosystem.config.js
   ```

6. **Start nginx**
   ```bash
   nginx.exe
   ```

7. **Access the application**
   Open your browser and go to `http://localhost`

## 📦 File Structure

```
image-to-pdf-converter/
├── server.js                  # Express server (multi-instance)
├── index.html                 # Frontend UI
├── script.js                  # Client-side logic
├── style.css                  # Styling
├── package.json               # Dependencies
├── ecosystem.config.js        # PM2 configuration (4 instances)
├── LOAD_BALANCER.md          # Load balancing documentation
├── uploads/                   # Temporary file storage
├── logs/                      # PM2 process logs
└── .gitignore
```

## 🎯 How to Use

1. **Upload Images**
   - Drag & drop images or click to select
   - Supports JPG, PNG, GIF, BMP, WebP, TIFF, and more

2. **Convert to PDF**
   - Click "Convert to PDF" button
   - Each image becomes a separate page
   - Automatic size optimization

3. **Download**
   - PDF automatically downloads as `converted.pdf`
   - Temporary files are automatically cleaned up

## ⚙️ PM2 Commands

```bash
# View status
pm2 status

# Monitor in real-time
pm2 monit

# View logs
pm2 logs
pm2 logs converter-1

# Restart
pm2 restart all
pm2 reload ecosystem.config.js

# Stop/Delete
pm2 stop all
pm2 delete all

# Auto-start on boot
pm2 startup
pm2 save
```

## 🔧 Configuration

### Multer Upload Limits
- **Max file size**: 500MB per file
- **Destination**: `./uploads/`

### Timeout
- **Node.js**: 20 minutes
- **nginx**: 10 minutes

### Load Balancer
- **Algorithm**: Round-robin
- **Instances**: 4 parallel servers
- **Health check**: max_fails=3, fail_timeout=30s

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### PM2 processes not starting
```bash
pm2 resurrect
pm2 save
```

### nginx not reloading
```bash
cd C:\nginx\nginx-1.24.0
.\nginx.exe -s reload
```

## 📊 Performance

- **Concurrent Users**: 4-8 simultaneous conversions
- **Response Time**: < 5 seconds for typical images
- **Memory per Instance**: ~65MB
- **Total Memory**: ~260MB (4 instances)

## 🔐 Security Features

- File size limits to prevent abuse
- Automatic cleanup of temporary files
- Error handling for malformed images
- Request timeout protection

## 📝 Environment Variables

Create a `.env` file (optional):
```
NODE_ENV=production
PORT=3000
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=500mb
TIMEOUT=1200000
```

## 🌐 Deployment Options

### Free Hosting Services
1. **Render** - Supports Node.js, free tier available
2. **Railway** - Node.js support with generous free tier
3. **Heroku** - Free tier (with payment method)
4. **Vercel** - Great for serverless, limited backend
5. **Replit** - Free hosting with easy deployment

### Deployment Steps for Render/Railway
1. Push to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy!

See `DEPLOYMENT.md` for detailed instructions.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ for efficient image-to-PDF conversion**
