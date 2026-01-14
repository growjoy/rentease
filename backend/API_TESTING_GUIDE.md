# RentEase API - Testing Guide

## 🚀 Backend API is Ready!

The backend has been successfully refactored with multi-role authentication system.

## 📊 Database Status
- ✅ **users** table (3 users seeded)
- ✅ **facilities** table (15 facilities)
- ✅ **kosan** table (empty, ready for data)
- ✅ **kos_facilities** pivot table
- ✅ **bookings** table (empty, ready for data)

## 👥 Test Credentials

### Admin Account
- **Email**: admin@rentase.com
- **Password**: admin123
- **Role**: admin

### Pemilik Kos Account
- **Email**: siti@example.com
- **Password**: pemilik123
- **Role**: pemilikkos

### Penyewa Account
- **Email**: budi@example.com
- **Password**: penyewa123
- **Role**: penyewa

## 🔗 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Public Endpoints

#### Health Check
```http
GET /health
```

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "penyewa",  // or "pemilikkos"
  "phone": "081234567890",
  "address": "Jl. Example No. 1"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@rentase.com",
  "password": "admin123"
}

Response:
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Administrator",
    "email": "admin@rentase.com",
    "role": "admin",
    "phone": "081234567890",
    "address": "Jl. Admin No. 1"
  }
}
```

#### Get All Kosan (with facilities)
```http
GET /kosan
Query params: ?jenis=Putra&minHarga=1000000&maxHarga=2000000&search=keyword
```

#### Get Facilities
```http
GET /facilities
```

### Admin Endpoints
**Requires**: `Authorization: Bearer <admin_token>`

```http
GET /admin/dashboard/stats
GET /admin/users?page=1&limit=10&role=penyewa&search=keyword
PUT /admin/users/:id/role
GET /admin/reports/transactions?startDate=2026-01-01&endDate=2026-12-31
GET /admin/reports/financial
GET /admin/facilities
POST /admin/facilities
DELETE /admin/facilities/:id
```

### Penyewa Endpoints
**Requires**: `Authorization: Bearer <penyewa_token>`

```http
GET /penyewa/dashboard
GET /penyewa/bookings
POST /penyewa/bookings
PUT /penyewa/bookings/:id
DELETE /penyewa/bookings/:id
```

### Pemilik Kos Endpoints
**Requires**: `Authorization: Bearer <pemilik_token>`

```http
GET /pemilik/dashboard/stats
GET /pemilik/kos
POST /pemilik/kos (with multipart/form-data for foto)
PUT /pemilik/kos/:id
DELETE /pemilik/kos/:id
GET /pemilik/transactions
```

## 🧪 Testing with Postman/Thunder Client

1. **Import Environment Variables**:
   - BASE_URL: `http://localhost:5000/api`

2. **Test Flow**:
   ```
   1. POST /auth/login (get token)
   2. Save token to environment
   3. Use token in Authorization header for protected routes
   ```

3. **Example: Create Kos as Pemilik**:
   ```http
   POST /pemilik/kos
   Authorization: Bearer <pemilik_token>
   Content-Type: multipart/form-data

   nama: Kos Mawar
   alamat: Jl. Mawar No. 1
   harga: 1500000
   deskripsi: Kos nyaman dekat kampus
   jenis: Putra
   facilities: [1, 2, 3, 5, 8]  // Array of facility IDs
   whatsapp: 081234567890
   foto: <file upload>
   ```

## 📝 Available Facilities (IDs)

1. WiFi Gratis (Wifi)
2. AC (Wind)
3. Kamar Mandi Dalam (Bath)
4. Kasur (Bed)
5. Lemari (Cabinet)
6. Meja Belajar (Desk)
7. Kursi (Chair)
8. Parkir Motor (Bike)
9. Parkir Mobil (Car)
10. Dapur Bersama (ChefHat)
11. Laundry (WashingMachine)
12. Security 24 Jam (Shield)
13. CCTV (Camera)
14. Listrik Termasuk (Zap)
15. Air Termasuk (Droplet)

## 🔐 Authorization Middleware

The API uses role-based authorization:
- **Public routes**: No authentication required
- **Admin routes**: Requires admin role
- **Penyewa routes**: Requires penyewa role
- **Pemilik routes**: Requires pemilikkos role

Attempting to access a route with wrong role will return:
```json
{
  "message": "Akses ditolak. Role Anda tidak memiliki izin untuk mengakses resource ini."
}
```

## 🎯 Next Steps

1. **Frontend Integration**: Update frontend to use new authentication endpoints
2. **Test All Endpoints**: Use Postman/Thunder Client to test each endpoint
3. **Add Sample Data**: Create some kosan entries via pemilik account
4. **Test Booking Flow**: Create bookings as penyewa

## 📚 Documentation Files

- `database_schema.sql` - Complete database structure
- `database_migration.sql` - Migration script (already executed)
- `.env.example` - Environment variables template
- `generateHash.js` - Password hash generator utility
