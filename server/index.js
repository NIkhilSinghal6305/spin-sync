const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const prisma = require('./prisma');
const { generateToken, verifyToken, verifyAdmin } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// ============================================================
// AUTH ROUTES
// ============================================================

// Sign up
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name: name || null,
        phone: phone || null,
        role: 'USER',
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    // Generate JWT
    const token = generateToken(user);

    res.status(201).json({ user, token });
  } catch (error) {
    console.error('[v0] Signup error:', error);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT
    const token = generateToken(user);

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error('[v0] Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Get current user (validate token)
app.get('/api/auth/me', verifyToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        city: true,
        zipCode: true,
        profileImage: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('[v0] Auth/me error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// ============================================================
// SERVICES ROUTES
// ============================================================

app.get('/api/services', async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(services);
  } catch (error) {
    console.error('[v0] Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

app.get('/api/services/:id', async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: req.params.id },
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    res.json(service);
  } catch (error) {
    console.error('[v0] Error fetching service:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// ============================================================
// BOOKINGS ROUTES
// ============================================================

app.get('/api/bookings/:userId', verifyToken, async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.params.userId },
      include: {
        service: true,
        payment: {
          select: { status: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Flatten for frontend compatibility
    const result = bookings.map((b) => ({
      id: b.id,
      userId: b.userId,
      serviceId: b.serviceId,
      quantity: b.quantity,
      totalPrice: Number(b.totalPrice),
      scheduledDate: b.scheduledDate,
      pickupAddress: b.pickupAddress,
      notes: b.notes,
      status: b.status,
      createdAt: b.createdAt,
      updatedAt: b.updatedAt,
      serviceName: b.service?.name,
      serviceDescription: b.service?.description,
      serviceCategory: b.service?.category,
      servicePrice: b.service ? Number(b.service.price) : null,
      paymentStatus: b.payment?.status || null,
    }));

    res.json(result);
  } catch (error) {
    console.error('[v0] Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

app.post('/api/bookings', verifyToken, async (req, res) => {
  try {
    const { userId, serviceId, quantity, scheduledDate, pickupAddress, notes } = req.body;

    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    const totalPrice = quantity * Number(service.price);

    const booking = await prisma.booking.create({
      data: {
        userId,
        serviceId,
        quantity,
        totalPrice,
        scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
        pickupAddress,
        notes,
        status: 'PENDING',
      },
    });

    res.status(201).json({ ...booking, totalPrice: Number(booking.totalPrice) });
  } catch (error) {
    console.error('[v0] Error creating booking:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

app.put('/api/bookings/:id', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: { status },
    });

    res.json({ ...booking, totalPrice: Number(booking.totalPrice) });
  } catch (error) {
    console.error('[v0] Error updating booking:', error);
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

// ============================================================
// PAYMENTS ROUTES
// ============================================================

app.post('/api/payments/create-intent', verifyToken, async (req, res) => {
  try {
    const { bookingId, amount, userId } = req.body;

    const payment = await prisma.payment.create({
      data: {
        bookingId,
        userId,
        amount,
        status: 'PENDING',
      },
    });

    // TODO: Implement Stripe payment intent creation
    res.json({ payment: { ...payment, amount: Number(payment.amount) }, clientSecret: 'placeholder' });
  } catch (error) {
    console.error('[v0] Error creating payment intent:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

app.get('/api/payments/:bookingId', verifyToken, async (req, res) => {
  try {
    const payment = await prisma.payment.findUnique({
      where: { bookingId: req.params.bookingId },
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({ ...payment, amount: Number(payment.amount) });
  } catch (error) {
    console.error('[v0] Error fetching payment:', error);
    res.status(500).json({ error: 'Failed to fetch payment' });
  }
});

// ============================================================
// REVIEWS ROUTES
// ============================================================

app.post('/api/reviews', verifyToken, async (req, res) => {
  try {
    const { bookingId, userId, rating, comment } = req.body;

    const review = await prisma.review.create({
      data: {
        bookingId,
        userId,
        rating,
        comment,
      },
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('[v0] Error creating review:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

app.get('/api/reviews/:serviceId', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: {
        booking: {
          serviceId: req.params.serviceId,
        },
      },
      include: {
        user: {
          select: {
            name: true,
            profileImage: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Flatten for compatibility
    const result = reviews.map((r) => ({
      id: r.id,
      bookingId: r.bookingId,
      userId: r.userId,
      rating: r.rating,
      comment: r.comment,
      createdAt: r.createdAt,
      name: r.user?.name,
      profileImage: r.user?.profileImage,
    }));

    res.json(result);
  } catch (error) {
    console.error('[v0] Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// ============================================================
// USER ROUTES
// ============================================================

app.get('/api/users/:id', verifyToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        city: true,
        zipCode: true,
        profileImage: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        bookings: {
          include: {
            service: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('[v0] Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

app.put('/api/users/:id', verifyToken, async (req, res) => {
  try {
    const { name, phone, address, city, zipCode, profileImage } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (city !== undefined) updateData.city = city;
    if (zipCode !== undefined) updateData.zipCode = zipCode;
    if (profileImage !== undefined) updateData.profileImage = profileImage;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        city: true,
        zipCode: true,
        profileImage: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.json(user);
  } catch (error) {
    console.error('[v0] Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// ============================================================
// ADMIN ROUTES
// ============================================================

app.get('/api/admin/bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: {
          select: { name: true, email: true },
        },
        service: {
          select: { name: true },
        },
        payment: {
          select: { status: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Flatten for compatibility
    const result = bookings.map((b) => ({
      ...b,
      totalPrice: Number(b.totalPrice),
      userName: b.user?.name,
      userEmail: b.user?.email,
      serviceName: b.service?.name,
      paymentStatus: b.payment?.status || null,
    }));

    res.json(result);
  } catch (error) {
    console.error('[v0] Error fetching admin bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

app.get('/api/admin/notifications', verifyToken, async (req, res) => {
  try {
    const notifications = await prisma.adminNotification.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    res.json(notifications);
  } catch (error) {
    console.error('[v0] Error fetching notifications:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[v0] Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`[v0] Backend server running on port ${PORT}`);
});
