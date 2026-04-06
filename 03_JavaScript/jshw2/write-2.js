fs = require('fs');

const data = fs.readFile('./example.txt', 'utf-8', (err, data) => {
  if (err) {
    console.error(err);
  }
  if (fs.existsSync('text-1.txt')) {
    console.log('file already exist');
  } else {
    fs.writeFile('./text-1.txt', data, (err) => {
      if (err) {
        console.log(err);
      }
    });
  }
});
