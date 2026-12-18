
const errorMiddleware = (error, req, res, next) => {
    console.error('Error:', error.message);

    if (res.headersSent) {
        return next(error);
    }

    let statusCode = error.statusCode || 500;
    let message = error.message || 'Error interno del servidor';

    if (error.code === '23505') {
        statusCode = 409;
        message = 'El registro ya existe en la base de datos';
    }

    if (error.code === '23503') {
        statusCode = 409;
        message = 'No se puede realizar la operación por una relación existente';
    }

    if (error.code === '23502') {
        statusCode = 400;
        message = 'Falta un campo obligatorio';
    }

    if (error.code === '22P02') {
        statusCode = 400;
        message = 'El formato de los datos enviados es incorrecto';
    }

    if (error.type === 'entity.parse.failed') {
        statusCode = 400;
        message = 'El JSON enviado no tiene un formato válido';
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && {
            error: error.message,
            stack: error.stack
        })
    });
};

module.exports = errorMiddleware;
