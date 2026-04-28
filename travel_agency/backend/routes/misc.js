const express = require('express');
const r1 = express.Router();
const r2 = express.Router();
const { getTestimonials } = require('../controllers/testimonialController');
const { submitContact } = require('../controllers/contactController');
const { body } = require('express-validator');

r1.get('/', getTestimonials);

const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message too short'),
];
r2.post('/', contactValidation, submitContact);

module.exports = { testimonialRouter: r1, contactRouter: r2 };
