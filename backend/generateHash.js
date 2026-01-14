const bcrypt = require('bcrypt');

const password = process.argv[2] || 'admin123';

bcrypt.hash(password, 10).then(hash => {
  console.log('\n=================================');
  console.log('Password:', password);
  console.log('Hash:', hash);
  console.log('=================================\n');
  console.log('Copy the hash above and use it in your SQL INSERT statement');
  console.log('or when creating users programmatically.\n');
}).catch(err => {
  console.error('Error generating hash:', err);
});