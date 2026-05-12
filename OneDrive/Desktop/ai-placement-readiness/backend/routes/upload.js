const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');  //  This is the multer instance
const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');
const { extractSkills } = require('../utils/skillExtractor');

// Helper to extract text from file
async function extractTextFromFile(filePath, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  
  if (ext === '.txt') {
    return fs.readFileSync(filePath, 'utf8');
  } 
  else if (ext === '.docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }
  else if (ext === '.pdf') {
    // For now, we skip PDF – you can add later
    throw new Error('PDF parsing is temporarily disabled. Please upload .txt or .docx.');
  }
  throw new Error('Unsupported file type');
}

//  upload.single('resume') will work now because upload is multer instance
router.post('/', upload.single('resume'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  try {
    const filePath = req.file.path;
    const originalName = req.file.originalname;
    
    const resumeText = await extractTextFromFile(filePath, originalName);
    const extractedSkills = extractSkills(resumeText);

    res.status(200).json({
      message: 'Resume uploaded and skills extracted (Phase 2)',
      file: {
        originalName: originalName,
        storedName: req.file.filename,
        size: req.file.size
      },
      extractedSkills: extractedSkills
    });
  } catch (error) {
    console.error('Upload error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;