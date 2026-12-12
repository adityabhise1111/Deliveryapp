import express, { Request, Response } from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { connectToDB } from './db/db.js';
import cors from 'cors';
import { corsOptions } from './config/cors';
import userRoutes from './routes/user.route';
import captainRoutes from './routes/captain.routes';
import mapRoutes from './routes/maps.routes';
import ridesRoutes from './routes/ride.routes';
import cookieParser from 'cookie-parser';
// Import models to ensure they are registered
import './model/user.model';
import './model/captain.model';
import './model/ride.model';


dotenv.config();


connectToDB();

const app = express()

app.use(cors(corsOptions));


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));



app.use('/users', userRoutes);
app.use('/captains', captainRoutes);


app.use('/maps', mapRoutes);
app.use('/rides', ridesRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send("hellow");
})

app.get('/health', (req: Request, res: Response) => {
    const dbStates: Record<number, string> = {
        0: 'disconnected',
        1: 'connected',
        2: 'connecting',
        3: 'disconnecting',
    };
    const state = mongoose.connection.readyState;
    const isHealthy = state === 1 || state === 2;
    res.status(isHealthy ? 200 : 503).json({
        status: isHealthy ? 'ok' : 'degraded',
        database: dbStates[state] || 'unknown',
        timestamp: new Date().toISOString(),
    });
})


export default app;