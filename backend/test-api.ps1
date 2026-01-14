# RentEase API Test Script
# PowerShell script to test all API endpoints

Write-Host "================================" -ForegroundColor Cyan
Write-Host "RentEase API Testing" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Base URL
$baseUrl = "http://localhost:5000/api"

# Test 1: Health Check
Write-Host "[TEST 1] Health Check" -ForegroundColor Yellow
$response = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
Write-Host "Status: $($response.status)" -ForegroundColor Green
Write-Host "Message: $($response.message)" -ForegroundColor Green
Write-Host ""

# Test 2: Admin Login
Write-Host "[TEST 2] Admin Login" -ForegroundColor Yellow
$loginBody = @{
    email = "admin@rentase.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
    $adminToken = $loginResponse.token
    Write-Host "✓ Login successful" -ForegroundColor Green
    Write-Host "User: $($loginResponse.user.name) | Role: $($loginResponse.user.role)" -ForegroundColor Green
    Write-Host "Token: $($adminToken.Substring(0, 20))..." -ForegroundColor Gray
} catch {
    Write-Host "✗ Login failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 3: Get Facilities (Public)
Write-Host "[TEST 3] Get Facilities (Public)" -ForegroundColor Yellow
try {
    $facilities = Invoke-RestMethod -Uri "$baseUrl/facilities" -Method Get
    Write-Host "✓ Retrieved $($facilities.Count) facilities" -ForegroundColor Green
    $facilities[0..2] | ForEach-Object { Write-Host "  - $($_.name) ($($_.icon))" -ForegroundColor Gray }
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 4: Admin Dashboard Stats
Write-Host "[TEST 4] Admin Dashboard Stats" -ForegroundColor Yellow
try {
    $headers = @{ Authorization = "Bearer $adminToken" }
    $stats = Invoke-RestMethod -Uri "$baseUrl/admin/dashboard/stats" -Method Get -Headers $headers
    Write-Host "✓ Dashboard stats retrieved" -ForegroundColor Green
    Write-Host "  Total Penyewa: $($stats.totalPenyewa)" -ForegroundColor Gray
    Write-Host "  Total Pemilik Kos: $($stats.totalPemilikKos)" -ForegroundColor Gray
    Write-Host "  Total Penjualan: Rp $($stats.totalPenjualan)" -ForegroundColor Gray
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 5: Pemilik Login
Write-Host "[TEST 5] Pemilik Kos Login" -ForegroundColor Yellow
$pemilikLoginBody = @{
    email = "siti@example.com"
    password = "pemilik123"
} | ConvertTo-Json

try {
    $pemilikLogin = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $pemilikLoginBody -ContentType "application/json"
    $pemilikToken = $pemilikLogin.token
    Write-Host "✓ Login successful" -ForegroundColor Green
    Write-Host "User: $($pemilikLogin.user.name) | Role: $($pemilikLogin.user.role)" -ForegroundColor Green
} catch {
    Write-Host "✗ Login failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 6: Pemilik Dashboard Stats
Write-Host "[TEST 6] Pemilik Dashboard Stats" -ForegroundColor Yellow
try {
    $headers = @{ Authorization = "Bearer $pemilikToken" }
    $pemilikStats = Invoke-RestMethod -Uri "$baseUrl/pemilik/dashboard/stats" -Method Get -Headers $headers
    Write-Host "✓ Dashboard stats retrieved" -ForegroundColor Green
    Write-Host "  Jumlah Kos: $($pemilikStats.jumlahKos)" -ForegroundColor Gray
    Write-Host "  Kos Tersewa: $($pemilikStats.kosTersewa)" -ForegroundColor Gray
    Write-Host "  Pendapatan Bulan Ini: Rp $($pemilikStats.pendapatanBulanIni)" -ForegroundColor Gray
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 7: Penyewa Login
Write-Host "[TEST 7] Penyewa Login" -ForegroundColor Yellow
$penyewaLoginBody = @{
    email = "budi@example.com"
    password = "penyewa123"
} | ConvertTo-Json

try {
    $penyewaLogin = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $penyewaLoginBody -ContentType "application/json"
    $penyewaToken = $penyewaLogin.token
    Write-Host "✓ Login successful" -ForegroundColor Green
    Write-Host "User: $($penyewaLogin.user.name) | Role: $($penyewaLogin.user.role)" -ForegroundColor Green
} catch {
    Write-Host "✗ Login failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 8: Penyewa Dashboard
Write-Host "[TEST 8] Penyewa Dashboard" -ForegroundColor Yellow
try {
    $headers = @{ Authorization = "Bearer $penyewaToken" }
    $penyewaDashboard = Invoke-RestMethod -Uri "$baseUrl/penyewa/dashboard" -Method Get -Headers $headers
    Write-Host "✓ Dashboard retrieved" -ForegroundColor Green
    Write-Host "  Recent Bookings: $($penyewaDashboard.recentBookings.Count)" -ForegroundColor Gray
    Write-Host "  Recommendations: $($penyewaDashboard.recommendations.Count)" -ForegroundColor Gray
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test 9: Register New User
Write-Host "[TEST 9] Register New Penyewa" -ForegroundColor Yellow
$registerBody = @{
    name = "Test User"
    email = "testuser@example.com"
    password = "test123"
    role = "penyewa"
    phone = "081234567899"
} | ConvertTo-Json

try {
    $registerResponse = Invoke-RestMethod -Uri "$baseUrl/auth/register" -Method Post -Body $registerBody -ContentType "application/json"
    Write-Host "✓ Registration successful" -ForegroundColor Green
    Write-Host "User: $($registerResponse.user.name)" -ForegroundColor Gray
} catch {
    Write-Host "✗ Failed (might already exist): $_" -ForegroundColor Yellow
}
Write-Host ""

# Test 10: Get All Kosan (Public)
Write-Host "[TEST 10] Get All Kosan (Public)" -ForegroundColor Yellow
try {
    $kosan = Invoke-RestMethod -Uri "$baseUrl/kosan" -Method Get
    Write-Host "✓ Retrieved $($kosan.Count) kosan" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Testing Complete!" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
