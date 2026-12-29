const fs = require('fs');

// Write to a file
fs.writeFileSync('sample.txt', 'Welcome to Node.js File Handling!');

// Read from a file
const data = fs.readFileSync('sample.txt', 'utf8');
console.log('File Content:', data);

// Append data
fs.appendFileSync('sample.txt', '\nLearning the fs module.');

// Read updated content
const updatedData = fs.readFileSync('sample.txt', 'utf8');
console.log('Updated Content:\n' + updatedData);

// Rename file
fs.renameSync('sample.txt', 'renamed.txt');
console.log('File renamed successfully.');

// Check file existence
console.log('File exists:', fs.existsSync('renamed.txt'));

// Delete file
fs.unlinkSync('renamed.txt');
console.log('File deleted successfully.');