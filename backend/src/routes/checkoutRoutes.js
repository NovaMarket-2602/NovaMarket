const express = require('express');
const { rateLimit } = require('express-rate-limit');
const router = express.Router();

const checkoutController = require('../controllers/checkoutController');

const {
    authenticateToken
} = require('../middleware/authMiddleware');

// Limite global de solicitudes para pruebas locales.
const LIMITE_SOLICITUDES = 60;
const VENTANA_MS = 60000;

let inicioVentana = Date.now();
let solicitudes = 0;

// Restringir checkout invitado a entornos QA habilitados.
function soloQA(req, res, next) {

    const direccionesLocales = [
        '127.0.0.1',
        '::1',
        '::ffff:127.0.0.1'
    ];

    const qaLocal =
        process.env.NODE_ENV === 'development' &&
        process.env.SEED_QA === 'true' &&
        direccionesLocales.includes(req.socket.remoteAddress);

    const qaOnline =
        process.env.NODE_ENV === 'production' &&
        process.env.SEED_QA === 'false' &&
        process.env.QA_GUEST_CHECKOUT_ENABLED === 'true';

    if (!qaLocal && !qaOnline) {
        return res.status(403).json({
            success: false,
            message: 'Checkout invitado no habilitado.'
        });
    }

    next();
}

const limitarCheckoutOnline = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skip: () => process.env.NODE_ENV !== 'production',
    message: {
        success: false,
        message: 'Demasiadas solicitudes. Intenta nuevamente en unos minutos.'
    }
});

// Limitar solicitudes al checkout invitado.
function limitarSolicitudes(req, res, next) {

    const ahora = Date.now();

    if (ahora - inicioVentana >= VENTANA_MS) {
        inicioVentana = ahora;
        solicitudes = 0;
    }

    if (solicitudes >= LIMITE_SOLICITUDES) {

        const segundos = Math.ceil(
            (VENTANA_MS - (ahora - inicioVentana)) / 1000
        );

        res.set('Retry-After', String(segundos));

        return res.status(429).json({
            success: false,
            message: 'Demasiadas solicitudes. Intenta nuevamente.'
        });
    }

    solicitudes++;

    next();
}

// Checkout autenticado.
router.post(
    '/',
    authenticateToken,
    checkoutController.create
);

// Checkout invitado exclusivo de QA habilitado.
router.post(
    '/guest',
    soloQA,
    limitarCheckoutOnline,
    limitarSolicitudes,
    checkoutController.createGuest
);

module.exports = router;