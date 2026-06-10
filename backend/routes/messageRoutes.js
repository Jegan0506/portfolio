const express = require('express');
const router = express.Router();
const { createMessage, getMessages, markAsRead, deleteMessage } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', createMessage);                          // public — contact form
router.get('/', protect, getMessages);                    // admin only
router.patch('/:id/read', protect, markAsRead);           // admin only
router.delete('/:id', protect, deleteMessage);            // admin only

module.exports = router;
