# Database Setup Guide

## Overview

Spin Sync uses **MySQL** as the database with **raw SQL queries** (no ORM). This provides maximum flexibility and control over database operations.

## Prerequisites

- MySQL 5.7+ or MySQL 8.0+
- mysql2 npm package (already included in dependencies)

## Database Schema

### Tables

1. **users** - User accounts and profiles
2. **services** - Laundry services offered
3. **bookings** - Customer service bookings
4. **payments** - Payment records for bookings
5. **reviews** - Customer reviews for services
6. **adminNotifications** - Notifications for admin panel

## Setup Instructions

### 1. Create Database

Run the SQL setup script:

```bash
mysql -u root -p < scripts/setup-database.sql
```

This will:
- Create the `spin_sync` database
- Create all 6 tables with proper indexes
- Insert sample service data

### 2. Verify Setup

Connect to MySQL and verify:

```bash
mysql -u root -p
USE spin_sync;
SHOW TABLES;
SELECT * FROM services;
```

You should see 6 sample services listed.

### 3. Update Environment Variables

Create `.env` file with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spin_sync
```

## Database Structure

### users
```sql
id VARCHAR(36) PRIMARY KEY
firebaseId VARCHAR(255) UNIQUE
email VARCHAR(255) UNIQUE
name VARCHAR(255)
phone VARCHAR(20)
address VARCHAR(500)
city VARCHAR(100)
zipCode VARCHAR(20)
profileImage LONGTEXT
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

### services
```sql
id VARCHAR(36) PRIMARY KEY
name VARCHAR(255)
description LONGTEXT
category VARCHAR(100)
price DECIMAL(10, 2)
image LONGTEXT
isActive BOOLEAN
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

### bookings
```sql
id VARCHAR(36) PRIMARY KEY
userId VARCHAR(36) FOREIGN KEY
serviceId VARCHAR(36) FOREIGN KEY
quantity INT
totalPrice DECIMAL(10, 2)
scheduledDate TIMESTAMP
pickupAddress VARCHAR(500)
notes LONGTEXT
status VARCHAR(50) -- PENDING, CONFIRMED, COMPLETED, CANCELLED
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

### payments
```sql
id VARCHAR(36) PRIMARY KEY
bookingId VARCHAR(36) FOREIGN KEY UNIQUE
userId VARCHAR(36) FOREIGN KEY
amount DECIMAL(10, 2)
status VARCHAR(50) -- PENDING, COMPLETED, FAILED
stripePaymentIntentId VARCHAR(255)
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

### reviews
```sql
id VARCHAR(36) PRIMARY KEY
bookingId VARCHAR(36) FOREIGN KEY UNIQUE
userId VARCHAR(36) FOREIGN KEY
rating INT (1-5)
comment LONGTEXT
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

### adminNotifications
```sql
id VARCHAR(36) PRIMARY KEY
bookingId VARCHAR(36) FOREIGN KEY
message VARCHAR(500)
type VARCHAR(50)
isRead BOOLEAN
createdAt TIMESTAMP
updatedAt TIMESTAMP
```

## Sample Services

The setup script automatically inserts these services:

1. **Standard Wash** - $25.00
2. **Dry Cleaning** - $45.00
3. **Express Service** - $35.00
4. **Ironing Service** - $20.00
5. **Stain Removal** - $30.00
6. **Bulk Wash** - $15.00

## Query Examples

### Get All Services
```javascript
const services = await query('SELECT * FROM services WHERE isActive = true');
```

### Create a Booking
```javascript
const bookingId = uuidv4();
await query(
  `INSERT INTO bookings (id, userId, serviceId, quantity, totalPrice, scheduledDate, pickupAddress, notes, status, createdAt, updatedAt)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', NOW(), NOW())`,
  [bookingId, userId, serviceId, quantity, totalPrice, scheduledDate, pickupAddress, notes]
);
```

### Get User Bookings
```javascript
const bookings = await query(
  `SELECT b.*, s.*, p.status as paymentStatus
   FROM bookings b
   LEFT JOIN services s ON b.serviceId = s.id
   LEFT JOIN payments p ON b.bookingId = p.bookingId
   WHERE b.userId = ?
   ORDER BY b.createdAt DESC`,
  [userId]
);
```

## Database Connection

The app uses `mysql2/promise` for database operations. Connection is managed in `server/db.js`:

```javascript
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
```

## Backup & Restoration

### Backup
```bash
mysqldump -u root -p spin_sync > backup.sql
```

### Restore
```bash
mysql -u root -p spin_sync < backup.sql
```

## Performance Tips

1. **Use Indexes**: All frequently queried columns are indexed
2. **Connection Pool**: The app uses a connection pool for better performance
3. **Parameterized Queries**: All queries use parameters to prevent SQL injection
4. **Batch Operations**: For bulk inserts, consider using INSERT with multiple VALUES

## Troubleshooting

### Connection Errors
- Verify MySQL is running
- Check credentials in .env
- Ensure database exists: `SHOW DATABASES;`

### Table Not Found
- Verify setup script ran successfully
- Check database is selected: `USE spin_sync;`
- List tables: `SHOW TABLES;`

### Foreign Key Errors
- Ensure referenced records exist before inserting
- Check foreign key constraints: `SHOW CREATE TABLE bookings;`

## Adding New Tables/Columns

To add a new table or column:

1. Create SQL migration script
2. Run it: `mysql -u root -p spin_sync < migration.sql`
3. Update backend queries accordingly
4. Test thoroughly before deploying
