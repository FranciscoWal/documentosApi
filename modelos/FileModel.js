const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  metadata: {
    titulo: {
      type: String,
      required: true
    }
  },
  chunkSize: {
    type: Number,
    required: true
  },
  length: {
    type: Number,
    required: true
  },
  uploadDate: {
    type: Date,
    required: true,
    default: Date.now
  }
}, {
  timestamps: false // Disable automatic timestamps since we have uploadDate
});

module.exports = mongoose.model('fs.files', fileSchema);