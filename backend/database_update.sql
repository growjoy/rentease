-- 1. Create Facilities Master Table
CREATE TABLE fasilitas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_fasilitas VARCHAR(100) NOT NULL,
    icon VARCHAR(100) NOT NULL -- Store Lucide icon name (e.g., 'Wifi', 'Car')
);

-- 2. Create Users Table with Roles
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Ibu Kos', 'Penyewa') DEFAULT 'Penyewa',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Add Columns to Kosan Table (WhatsApp & Facilities stored as text/JSON if needed for legacy compatibility)
-- Note: 'fasilitas' column in kosan can store a comma-separated string of facility IDs or Names if that's the chosen design.
-- Ideally, a Many-to-Many table (kosan_fasilitas) is better, but for simplicity requested, we'll keep the text column or update it.
-- Based on previous context, 'fasilitas' column ALREADY EXISTS (added in previous step).
-- We just need to add 'whatsapp'.

ALTER TABLE kosan
ADD COLUMN whatsapp VARCHAR(20) NULL AFTER fasilitas;
