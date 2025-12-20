const Repair = require('../models/repairModel');
const { createRepair, getRepairs } = require('../controllers/repairController');

// Mock the Repair model
jest.mock('../models/repairModel');

describe('repairController', () => {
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

  describe('createRepair', () => {
    test('should successfully create a repair with all fields', async () => {
      const mockRepair = {
        _id: 'repair123',
        title: 'Fix broken widget',
        description: 'Widget needs replacement',
        status: 'open',
        createdAt: new Date('2024-01-01T10:00:00Z'),
      };

      req.body = {
        title: 'Fix broken widget',
        description: 'Widget needs replacement',
        status: 'open',
      };

      Repair.create.mockResolvedValue(mockRepair);

      await createRepair(req, res, next);

      expect(Repair.create).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockRepair);
      expect(next).not.toHaveBeenCalled();
    });

    test('should create repair with default status', async () => {
      const mockRepair = {
        _id: 'repair124',
        title: 'Oil change',
        description: 'Regular maintenance',
        status: 'open',
        createdAt: new Date(),
      };

      req.body = {
        title: 'Oil change',
        description: 'Regular maintenance',
      };

      Repair.create.mockResolvedValue(mockRepair);

      await createRepair(req, res, next);

      expect(Repair.create).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockRepair);
    });

    test('should create repair with minimal data', async () => {
      const mockRepair = {
        _id: 'repair125',
        title: 'Quick fix',
        status: 'open',
        createdAt: new Date(),
      };

      req.body = {
        title: 'Quick fix',
      };

      Repair.create.mockResolvedValue(mockRepair);

      await createRepair(req, res, next);

      expect(Repair.create).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
    });

    test('should handle database errors during repair creation', async () => {
      const mockError = new Error('Database error');
      req.body = {
        title: 'Fix broken widget',
        description: 'Widget needs replacement',
      };

      Repair.create.mockRejectedValue(mockError);

      await createRepair(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should handle validation errors', async () => {
      const mockError = new Error('Validation failed');
      mockError.name = 'ValidationError';
      req.body = {};

      Repair.create.mockRejectedValue(mockError);

      await createRepair(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });

    test('should create repair with different status values', async () => {
      const statusValues = ['open', 'in-progress', 'completed', 'closed'];

      for (const status of statusValues) {
        const mockRepair = {
          _id: `repair-${status}`,
          title: 'Test repair',
          status: status,
          createdAt: new Date(),
        };

        req.body = {
          title: 'Test repair',
          status: status,
        };

        Repair.create.mockResolvedValue(mockRepair);

        await createRepair(req, res, next);

        expect(Repair.create).toHaveBeenCalledWith(req.body);
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(mockRepair);
      }
    });
  });

  describe('getRepairs', () => {
    test('should successfully retrieve all repairs', async () => {
      const mockRepairs = [
        {
          _id: 'repair1',
          title: 'Fix A',
          description: 'Description A',
          status: 'open',
          createdAt: new Date('2024-01-01T10:00:00Z'),
        },
        {
          _id: 'repair2',
          title: 'Fix B',
          description: 'Description B',
          status: 'completed',
          createdAt: new Date('2024-01-02T10:00:00Z'),
        },
      ];

      Repair.find.mockResolvedValue(mockRepairs);

      await getRepairs(req, res, next);

      expect(Repair.find).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(mockRepairs);
      expect(next).not.toHaveBeenCalled();
    });

    test('should return empty array when no repairs exist', async () => {
      Repair.find.mockResolvedValue([]);

      await getRepairs(req, res, next);

      expect(Repair.find).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith([]);
    });

    test('should handle database errors during repair retrieval', async () => {
      const mockError = new Error('Database connection error');
      Repair.find.mockRejectedValue(mockError);

      await getRepairs(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.json).not.toHaveBeenCalled();
    });

    test('should handle network timeout errors', async () => {
      const mockError = new Error('Network timeout');
      mockError.code = 'ETIMEDOUT';
      Repair.find.mockRejectedValue(mockError);

      await getRepairs(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
    });

    test('should retrieve repairs with various status types', async () => {
      const mockRepairs = [
        { _id: '1', title: 'Repair 1', status: 'open', createdAt: new Date() },
        { _id: '2', title: 'Repair 2', status: 'in-progress', createdAt: new Date() },
        { _id: '3', title: 'Repair 3', status: 'completed', createdAt: new Date() },
        { _id: '4', title: 'Repair 4', status: 'closed', createdAt: new Date() },
      ];

      Repair.find.mockResolvedValue(mockRepairs);

      await getRepairs(req, res, next);

      expect(res.json).toHaveBeenCalledWith(mockRepairs);
      expect(mockRepairs.length).toBe(4);
    });
  });
});