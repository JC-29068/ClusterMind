const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const output = fs.createWriteStream(path.join(__dirname, '../clustermind-mvp.zip'));
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`\n✅ Project successfully zipped! (${archive.pointer()} total bytes)`);
  console.log(`You can now download 'clustermind-mvp.zip' from the root directory.`);
});

archive.on('error', (err) => { throw err; });
archive.pipe(output);

// Add directories, ignoring node_modules and dist
archive.glob('**/*', {
  cwd: path.join(__dirname, '..'),
  ignore: ['**/node_modules/**', '**/dist/**', '.git/**', 'clustermind-mvp.zip']
});

archive.finalize();
