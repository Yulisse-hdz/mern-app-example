import multer from 'multer';

import AppError from '../utils/appError.js';
import {HTTP_STATUS} from '../utils/httpCodes.js';

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (_req, file, cb) => {
        const safeName = file.originalname.replace(/\s+/g, '_').toLowerCase();
        cb(null, `${Date.now()}_${safeName}`);
    }
});