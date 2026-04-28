const Contact = require('../models/Contact');
const { validationResult } = require('express-validator');

exports.submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, phone, interest, message } = req.body;

  try {
    const contact = await Contact.create({ name, email, phone, interest, message });
    res.status(201).json({ msg: 'Message received! We will contact you soon.', id: contact._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to submit. Please try again.' });
  }
};
