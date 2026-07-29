import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
export function setupMiddlewares(app, config) {
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(morgan('dev'));
}
