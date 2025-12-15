-- Run this as a MySQL administrative user (e.g. root)
-- Replace the password below with a secure password before running.

CREATE DATABASE IF NOT EXISTS `hotel_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'hoteluser'@'localhost' IDENTIFIED BY 'StrongPassword123!';
GRANT ALL PRIVILEGES ON `hotel_db`.* TO 'hoteluser'@'localhost';
FLUSH PRIVILEGES;

-- You can change the DB name, user, and password as needed.

-- Add indexes for performance
CREATE INDEX idx_users_email ON hotel_db.users(email);
CREATE INDEX idx_rooms_status ON hotel_db.rooms(status);
CREATE INDEX idx_bookings_user_id ON hotel_db.bookings(user_id);
CREATE INDEX idx_bookings_room_id ON hotel_db.bookings(room_id);

-- Create a view for active bookings
CREATE OR REPLACE VIEW hotel_db.view_active_bookings AS
SELECT b.id AS booking_id, u.name AS user_name, r.room_number, b.check_in, b.check_out, b.status
FROM hotel_db.bookings b
JOIN hotel_db.users u ON b.user_id = u.id
JOIN hotel_db.rooms r ON b.room_id = r.id
WHERE b.status = 'Confirmed';
