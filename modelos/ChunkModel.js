const mongoose = require('mongoose');

const chunkSchema = new mongoose.Schema({
  files_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'File'
  },
  n: {
    type: Number,
    required: true
  },
  data: {
    type: Buffer,
    required: true
  }
}, {
  timestamps: false
});

module.exports = mongoose.model('fs.chunks', chunkSchema);