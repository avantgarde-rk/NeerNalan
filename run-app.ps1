
Write-Host "Starting NeerNalan (High-Performance Client Mode)..." -ForegroundColor Cyan

# Frontend Setup
Write-Host "Installing Client Dependencies..."
cd frontend
npm install
Write-Host "Starting Development Server..." -ForegroundColor Green
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "run dev"

Write-Host "Application is running at: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend services are now simulated in the browser for maximum performance."
Read-Host "Press Enter to exit (Server will continue running in background)"
