const Shift = require('../models/shiftModel');
const { createShift, getShifts } = require('../controllers/shiftController');

// Mock the Shift model
jest.mock('../models/shiftModel');

describe('shiftController', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {},
      user: { _id: 'user123' },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('createShift', () => {
    test('should successfully create a shift with valid data', async () => {
      const mockShift = {
        _id: 'shift123',
        user: 'user123',
        start: new Date('2024-01-01T09:00:00Z'),
        end: new Date('2024-01-01T17:00:00Z'),
        notes: 'Regular shift',
      };

      req.body = {
        user: 'user123',
        start: '2024-01-01T09:00:00Z',
        end: '2024-01-01T17:00:00Z',
        notes: 'Regular shift',
      };

      Shift.create.mockResolvedValue(mockShift);

      await createShift(req, res, next);

      expect(Shift.create).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockShift);
      expect(next).not.toHaveBeenCalled();
    });

    test('should create shift without notes field', async () => {
      const mockShift = {
        _id: 'shift124',
        user: 'user123',
        start: new Date('2024-01-01T09:00:00Z'),
        end: new Date('2024-01-01T17:00:00Z'),
      };

      req.body = {
        user: 'user123',
        start: '2024-01-01T09:00:00Z',
        end: '2024-01-01T17:00:00Z',
      };

      Shift.create.mockResolvedValue(mockShift);

      await createShift(req, res, next);

      expect(Shift.create).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockShift);
    });

    test('should handle database errors during shift creation', async () => {
      const mockError = new Error('Database error');
      req.body = {
        user: 'user123',
        start: '2024-01-01T09:00:00Z',
        end: '2024-01-01T17:00:00Z',
      };

      Shift.create.mockRejectedValue(mockError);

      await createShift(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should handle validation errors for invalid shift data', async () => {
      const mockError = new Error('Validation failed');
      mockError.name = 'ValidationError';
      req.body = {
        // Missing required fields
      };

      Shift.create.mockRejectedValue(mockError);

      await createShift(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });

    test('should handle shift with empty body', async () => {
      const mockError = new Error('Invalid shift data');
      req.body = {};

      Shift.create.mockRejectedValue(mockError);

      await createShift(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });
  });

  describe('getShifts', () => {
    test('should successfully retrieve all shifts', async () => {
      const mockShifts = [
        {
          _id: 'shift1',
          user: 'user123',
          start: new Date('2024-01-01T09:00:00Z'),
          end: new Date('2024-01-01T17:00:00Z'),
          notes: 'Morning shift',
        },
        {
          _id: 'shift2',
          user: 'user456',
          start: new Date('2024-01-02T09:00:00Z'),
          end: new Date('2024-01-02T17:00:00Z'),
          notes: 'Afternoon shift',
        },
      ];

      Shift.find.mockResolvedValue(mockShifts);

      await getShifts(req, res, next);

      expect(Shift.find).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(mockShifts);
      expect(next).not.toHaveBeenCalled();
    });

    test('should return empty array when no shifts exist', async () => {
      Shift.find.mockResolvedValue([]);

      await getShifts(req, res, next);

      expect(Shift.find).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith([]);
    });

    test('should handle database errors during shift retrieval', async () => {
      const mockError = new Error('Database connection error');
      Shift.find.mockRejectedValue(mockError);

      await getShifts(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should handle timeout errors', async () => {
      const mockError = new Error('Query timeout');
      mockError.name = 'MongooseTimeoutError';
      Shift.find.mockRejectedValue(mockError);

      await getShifts(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });

    test('should retrieve shifts with populated user data', async () => {
      const mockShifts = [
        {
          _id: 'shift1',
          user: {
            _id: 'user123',
            name: 'John Doe',
            email: 'john@example.com',
          },
          start: new Date('2024-01-01T09:00:00Z'),
          end: new Date('2024-01-01T17:00:00Z'),
        },
      ];

      Shift.find.mockResolvedValue(mockShifts);

      await getShifts(req, res, next);

      expect(res.json).toHaveBeenCalledWith(mockShifts);
    });
  });
});