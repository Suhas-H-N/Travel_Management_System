const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getBooking, cancelBooking, downloadTicket } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', createBooking);
router.get('/', getMyBookings);
router.get('/:id', getBooking);
router.put('/:id/cancel', cancelBooking);
router.get('/:id/ticket', downloadTicket);

module.exports = router;
