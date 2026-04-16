# Prisma Removal & Raw SQL Migration

This document outlines the changes made to remove Prisma ORM and replace it with raw MySQL queries.

## Changes Made

### 1. Dependencies Updated

**Removed:**
- `@prisma/client` - Prisma client library
- `prisma` - Prisma CLI tool

**Added:**
- `mysql2` - MySQL driver for Node.js

### 2. Files Removed

- `prisma/schema.prisma` - Prisma schema definition
- `prisma/migrations/init/migration.sql` - Prisma migration files

### 3. Files Added

- `server/db.js` - MySQL connection pool and query utility
- `scripts/setup-database.sql` - Complete SQL schema setup script
- `scripts/DATABASE_SETUP.md` - Detailed database setup guide

### 4. Files Modified

**package.json:**
- Removed Prisma scripts (`prisma:generate`, `prisma:migrate`)
- Updated build script to remove `prisma generate`
- Added `mysql2` dependency

**server/index.js:**
- Replaced all Prisma calls with raw SQL queries
- Updated all API endpoints to use `query()` function
- Added UUID generation for new records
- Maintained all existing functionality

**.env.example:**
- Replaced `DATABASE_URL` with individual MySQL credentials:
  - `DB_HOST`
  - `DB_USER`
  - `DB_PASSWORD`
  - `DB_NAME`
- Added `PORT` for backend server

**SETUP.md:**
- Updated database setup instructions
- Replaced Prisma migration steps with SQL setup script
- Updated database connection details
- Simplified installation process

**DEPLOYMENT_CHECKLIST.md:**
- Updated database testing checklist
- Replaced Prisma migration checks with SQL script execution
- Updated environment variables section

### 5. Implementation Details

#### Connection Pool (server/db.js)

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

#### Query Function

All database operations use a `query()` helper:

```javascript
async function query(sql, params = []) {
  const connection = await getConnection();
  try {
    const [results] = await connection.execute(sql, params);
    return results;
  } finally {
    connection.release();
  }
}
```

#### UUID Generation

For new records, UUIDs are generated using the `uuid` package:

```javascript
const { v4: uuidv4 } = require('uuid');
const id = uuidv4();
```

## Benefits of This Approach

1. **No ORM Overhead** - Direct control over queries
2. **Better Performance** - Optimized SQL queries specific to needs
3. **Reduced Dependencies** - Fewer packages to maintain
4. **Full Control** - Easy to write complex queries or raw SQL
5. **Simpler Debugging** - Query logs show actual SQL being executed

## Migration Guide for Developers

### Before (Prisma)
```javascript
const service = await prisma.service.findUnique({
  where: { id: serviceId },
});
```

### After (Raw SQL)
```javascript
const services = await query(
  'SELECT * FROM services WHERE id = ?',
  [serviceId]
);
const service = services[0];
```

### Before (Prisma - Create)
```javascript
const booking = await prisma.booking.create({
  data: {
    userId,
    serviceId,
    quantity,
    totalPrice,
    scheduledDate,
    pickupAddress,
    notes,
  },
});
```

### After (Raw SQL)
```javascript
const bookingId = uuidv4();
await query(
  `INSERT INTO bookings (id, userId, serviceId, quantity, totalPrice, scheduledDate, pickupAddress, notes, status, createdAt, updatedAt)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', NOW(), NOW())`,
  [bookingId, userId, serviceId, quantity, totalPrice, scheduledDate, pickupAddress, notes]
);
```

## Database Setup

Run the SQL setup script once:

```bash
mysql -u root -p < scripts/setup-database.sql
```

This creates:
- Database: `spin_sync`
- All 6 tables with indexes
- Sample service data (6 services)

## Environment Configuration

Update `.env` with MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spin_sync
PORT=3001
```

## Testing

All API endpoints work the same way. No frontend changes were needed:

```bash
# Start backend
node server/index.js

# Test API
curl http://localhost:3001/api/services
curl http://localhost:3001/api/bookings/user-123
```

## Common Queries

See `scripts/DATABASE_SETUP.md` for comprehensive query examples and SQL syntax.

## Future Enhancements

If you need to add new features:

1. Write SQL migration script
2. Run it against the database
3. Update backend query functions
4. Test thoroughly
5. No code generation needed (unlike Prisma)

## Support

For database-related issues, refer to:
- `scripts/DATABASE_SETUP.md` - Complete database documentation
- `server/db.js` - Connection pool implementation
- `server/index.js` - All API queries
- `scripts/setup-database.sql` - Database schema
