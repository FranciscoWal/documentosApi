const express = require('express');
const ruta = express.Router();
let File = require('../modelos/FileModel');
let Chunk = require('../modelos/ChunkModel');


ruta.route('/files').get(async (req, res) => {
  try {
    const files = await File.find()
      .sort({ uploadDate: -1 }) // Sort by uploadDate in descending order (newest first)
      .lean(); // Use lean() for plain JavaScript objects
    const result = await Promise.all(
      files.map(async (file) => {
        const chunks = await Chunk.find({ files_id: file._id })
          .sort({ n: 1 }) // Sort by chunk index
          .select('data')
          .lean();
        
        // Combine chunk data (base64 strings)
        const chunkData = chunks.map(chunk => chunk.data.toString('base64')).join('');
        
        return {
          filename: file.filename,
          metadata: file.metadata,
          data: chunkData, // Combined base64 data
          length: file.length,
          uploadDate: file.uploadDate
        };
      })
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = ruta