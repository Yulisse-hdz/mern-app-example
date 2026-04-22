import {validaionResult} from 'express-validator';

import AppError from '../utils/appError.js'
import {HTTP_STATUS} from '../utils/httpCodes.js'

const validate =(req, _res,next)=> {
    const errors = validaionResult(req);
    if(errors.isEmpty()){
        return next();
    }

     const details = errors.array().map((err) => `${err.param}: ${err.msg}`).join(', ');
     return next (new AppError('validation error-${details}', HTTP_STATUS.UNPROCESSABLE_ENTITY));
};
export default validate;
