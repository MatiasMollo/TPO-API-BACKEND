import { validationResult } from 'express-validator';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: 'Errores de validación',
      errors: errors.array().map(e => ({ campo: e.param, mensaje: e.msg }))
    });
  }
  next();
};
