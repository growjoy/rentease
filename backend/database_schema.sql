-- ============================================
-- RentEase Database Schema
-- Complete database structure for multi-role kos rental system
-- ============================================

-- Drop existing tables if needed (be careful in production!)
DROP TABLE IF EXISTS kos_facilities;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS kosan;
DROP TABLE IF EXISTS facilities;
DROP TABLE IF EXISTS admins;
-- Keep users table but we'll alter it

-- ============================================
-- 1. USERS TABLE (Unified for all roles)
-- ============================================
-- First, check if users table exists and modify it
ALTER TABLE users 
  MODIFY COLUMN role ENUM('admin', 'penyewa', 'pemilikkos') DEFAULT 'penyewa',
  ADD COLUMN phone VARCHAR(20) NULL AFTER role,
  ADD COLUMN address TEXT NULL AFTER phone,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Rename 'nama' to 'name' for consistency
ALTER TABLE users CHANGE COLUMN nama name VARCHAR(100) NOT NULL;

-- ============================================
-- 2. FACILITIES TABLE (Master data)
-- ============================================
CREATE TABLE facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(100) NULL COMMENT 'Lucide icon name (e.g., Wifi, Car, Bath)',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 3. KOSAN TABLE (Boarding houses)
-- ============================================
-- Modify existing kosan table to add owner_id
ALTER TABLE kosan
  ADD COLUMN owner_id INT NULL AFTER id,
  ADD CONSTRAINT fk_kosan_owner FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL;

-- ============================================
-- 4. KOS_FACILITIES TABLE (Many-to-Many Pivot)
-- ============================================
CREATE TABLE kos_facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kos_id INT NOT NULL,
  facility_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kos_id) REFERENCES kosan(id) ON DELETE CASCADE,
  FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
  UNIQUE KEY unique_kos_facility (kos_id, facility_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 5. BOOKINGS TABLE (Transactions)
-- ============================================
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL COMMENT 'Penyewa who made the booking',
  kos_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (kos_id) REFERENCES kosan(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- SEED DATA
-- ============================================

-- Insert default admin user (password: admin123)
-- Password hash generated with bcrypt, rounds=10
INSERT INTO users (name, email, password, role, phone, address) VALUES
('Administrator', 'admin@rentase.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'admin', '081234567890', 'Jl. Admin No. 1');

-- Insert sample facilities
INSERT INTO facilities (name, icon) VALUES
('WiFi Gratis', 'Wifi'),
('AC', 'Wind'),
('Kamar Mandi Dalam', 'Bath'),
('Kasur', 'Bed'),
('Lemari', 'Cabinet'),
('Meja Belajar', 'Desk'),
('Kursi', 'Chair'),
('Parkir Motor', 'Bike'),
('Parkir Mobil', 'Car'),
('Dapur Bersama', 'ChefHat'),
('Laundry', 'WashingMachine'),
('Security 24 Jam', 'Shield'),
('CCTV', 'Camera'),
('Listrik Termasuk', 'Zap'),
('Air Termasuk', 'Droplet');

-- Insert sample pemilik kos user (password: pemilik123)
INSERT INTO users (name, email, password, role, phone, address) VALUES
('Ibu Siti', 'siti@example.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'pemilikkos', '081234567891', 'Jl. Pemilik No. 1');

-- Insert sample penyewa user (password: penyewa123)
INSERT INTO users (name, email, password, role, phone, address) VALUES
('Budi Santoso', 'budi@example.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'penyewa', '081234567892', 'Jl. Penyewa No. 1');

-- ============================================
-- INDEXES for Performance
-- ============================================
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_kosan_owner ON kosan(owner_id);
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_kos ON bookings(kos_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_dates ON bookings(start_date, end_date);

-- ============================================
-- NOTES
-- ============================================
-- 1. The 'fasilitas' column in kosan table is now deprecated
--    Use kos_facilities pivot table instead
-- 2. All passwords for sample users are set to: admin123, pemilik123, penyewa123
--    Change these in production!
-- 3. After running this schema, update backend controllers
--    to use the new table structure
