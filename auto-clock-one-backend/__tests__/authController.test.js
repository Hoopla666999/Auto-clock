const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { register, login } = require('../controllers/authController');

// Mock the User model
jest.mock('../models/userModel');

describe('authController', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('register', () => {
    test('should successfully register a new user with valid data', async () => {
      const mockUser = {
        _id: '123',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword',
      };

      req.body = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      User.create.mockResolvedValue(mockUser);

      await register(req, res, next);

      expect(User.create).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      });
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ user: mockUser });
      expect(next).not.toHaveBeenCalled();
    });

    test('should handle registration error when User.create fails', async () => {
      const mockError = new Error('Database error');
      req.body = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      User.create.mockRejectedValue(mockError);

      await register(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should handle registration with missing fields', async () => {
      const mockError = new Error('Validation error');
      req.body = {
        email: 'john@example.com',
        // missing name and password
      };

      User.create.mockRejectedValue(mockError);

      await register(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });

    test('should handle duplicate email registration', async () => {
      const mockError = new Error('E11000 duplicate key error');
      mockError.code = 11000;
      req.body = {
        name: 'John Doe',
        email: 'existing@example.com',
        password: 'password123',
      };

      User.create.mockRejectedValue(mockError);

      await register(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });
  });

  describe('login', () => {
    test('should successfully login with valid credentials', async () => {
      const mockUser = {
        _id: '123',
        name: 'John Doe',
        email: 'john@example.com',
      };

      req.body = {
        email: 'john@example.com',
        password: 'password123',
      };

      User.findOne.mockResolvedValue(mockUser);

      // Mock JWT_SECRET for consistent testing
      process.env.JWT_SECRET = 'test-secret';

      await login(req, res, next);

      expect(User.findOne).toHaveBeenCalledWith({ email: 'john@example.com' });
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          token: expect.any(String),
        })
      );
      expect(next).not.toHaveBeenCalled();

      // Verify token is valid
      const response = res.json.mock.calls[0][0];
      const decoded = jwt.verify(response.token, 'test-secret');
      expect(decoded.id).toBe('123');
    });

    test('should return 401 when user is not found', async () => {
      req.body = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      User.findOne.mockResolvedValue(null);

      await login(req, res, next);

      expect(User.findOne).toHaveBeenCalledWith({ email: 'nonexistent@example.com' });
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
      expect(next).not.toHaveBeenCalled();
    });

    test('should handle database errors during login', async () => {
      const mockError = new Error('Database connection error');
      req.body = {
        email: 'john@example.com',
        password: 'password123',
      };

      User.findOne.mockRejectedValue(mockError);

      await login(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should use default JWT_SECRET if not provided', async () => {
      const mockUser = {
        _id: '456',
        email: 'test@example.com',
      };

      req.body = {
        email: 'test@example.com',
      };

      delete process.env.JWT_SECRET;
      User.findOne.mockResolvedValue(mockUser);

      await login(req, res, next);

      const response = res.json.mock.calls[0][0];
      const decoded = jwt.verify(response.token, 'secret');
      expect(decoded.id).toBe('456');
    });

    test('should generate token with 1 day expiration', async () => {
      const mockUser = {
        _id: '789',
        email: 'expiry@example.com',
      };

      req.body = {
        email: 'expiry@example.com',
      };

      User.findOne.mockResolvedValue(mockUser);
      process.env.JWT_SECRET = 'test-secret';

      await login(req, res, next);

      const response = res.json.mock.calls[0][0];
      const decoded = jwt.verify(response.token, 'test-secret');
      
      // Token should expire in approximately 1 day
      const expiryTime = decoded.exp - decoded.iat;
      expect(expiryTime).toBe(86400); // 24 hours in seconds
    });

    test('should handle missing email in request body', async () => {
      req.body = {};

      User.findOne.mockResolvedValue(null);

      await login(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
    });
  });
});