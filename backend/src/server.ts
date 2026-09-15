import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config';
import apiRoutes from './routes';

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow local frontend and test runners
  credentials: true,
}));
app.use(express.json());

// Request logger for development
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api', apiRoutes);

// Root greeting & status
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to SMRITI Cognitive Care Backend API',
    problemStatement: 'SIH PS 26003 - MDoNER',
    status: 'online',
    endpoints: '/api/health',
  });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    error: 'An unexpected error occurred. Please try again.',
  });
});

// Start Server
app.listen(config.port, () => {
  console.log(`=========================================`);
  console.log(`  SMRITI Backend API running on port ${config.port}`);
  console.log(`  Environment: ${config.nodeEnv}`);
  console.log(`  AI Service Target: ${config.aiServiceUrl}`);
  console.log(`=========================================`);
});
