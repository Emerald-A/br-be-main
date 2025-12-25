import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import express, { Request, Response } from 'express';
import expressSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';
import hpp from 'hpp';
import cors from 'cors';
import * as UserAgent from 'express-useragent';
import dotenv from 'dotenv';
import { config } from 'dotenv-safe';
import connectDB from './config/db.config';
import errorHandler from './middlewares/error-handler.mw';

config();
dotenv.config();

const app = express();

app.use(bodyParser.json({ limit: '50mb', inflate: true }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());
app.use(expressSanitize());
app.use(helmet());
app.use(hpp());
app.use(cors());
app.use(UserAgent.express());

const dbSetup = async () => {
    await connectDB();
};
dbSetup();
app.get('/', (_: Request, res: Response) => {
    res.status(200).json({
        message: 'Brom Backend api v1.0.0',
        error: false,
        erros: [],
        data: {},
        status: 200,
    });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
