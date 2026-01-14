-- ============================================
-- RentEase Database Migration - Create Missing Tables
-- Run this to create facilities, kosan, kos_facilities, and bookings tables
-- ============================================

-- ============================================
-- 1. FACILITIES TABLE (Master data)
-- ============================================
CREATE TABLE IF NOT EXISTS facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(100) NULL COMMENT 'Lucide icon name (e.g., Wifi, Car, Bath)',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 2. KOSAN TABLE (Boarding houses)
-- ============================================
CREATE TABLE IF NOT EXISTS kosan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NULL,
  nama VARCHAR(100) NULL,
  alamat TEXT NULL,
  harga INT NULL,
  jenis ENUM('Putra','Putri','Campur') NOT NULL DEFAULT 'Campur',
  fasilitas TEXT NULL COMMENT 'Deprecated - use kos_facilities table instead',
  whatsapp VARCHAR(20) NULL,
  deskripsi TEXT NULL,
  foto VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 3. KOS_FACILITIES TABLE (Many-to-Many Pivot)
-- ============================================
CREATE TABLE IF NOT EXISTS kos_facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kos_id INT NOT NULL,
  facility_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kos_id) REFERENCES kosan(id) ON DELETE CASCADE,
  FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE,
  UNIQUE KEY unique_kos_facility (kos_id, facility_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 4. BOOKINGS TABLE (Transactions)
-- ============================================
CREATE TABLE IF NOT EXISTS bookings (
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
INSERT IGNORE INTO users (id, name, email, password, role, phone, address) VALUES
(1, 'Administrator', 'admin@rentase.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'admin', '081234567890', 'Jl. Admin No. 1');

-- Insert sample facilities
INSERT IGNORE INTO facilities (name, icon) VALUES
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
INSERT IGNORE INTO users (id, name, email, password, role, phone, address) VALUES
(2, 'Ibu Siti', 'siti@example.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'pemilikkos', '081234567891', 'Jl. Pemilik No. 1');

-- Insert sample penyewa user (password: penyewa123)
INSERT IGNORE INTO users (id, name, email, password, role, phone, address) VALUES
(3, 'Budi Santoso', 'budi@example.com', '$2b$10$aJ.5EcZ97wtsKvTRpwci/.vKB7VTXONfaKsJS0on3q8lUpJ9tDdfa', 'penyewa', '081234567892', 'Jl. Penyewa No. 1');

-- ============================================
-- INDEXES for Performance
-- ============================================
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_kosan_owner ON kosan(owner_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_kos ON bookings(kos_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_dates ON bookings(start_date, end_date);

-- ============================================
-- VERIFICATION
-- ============================================
SELECT 'Migration completed successfully!' as status;
SELECT COUNT(*) as total_facilities FROM facilities;
SELECT COUNT(*) as total_users FROM users;
