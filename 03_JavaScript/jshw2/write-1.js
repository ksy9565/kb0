fs = require('fs');

// const data = fs.readFileSync('./example.txt', 'utf-8');
// fs.writeFileSync('./text-1.txt', data);

const data = fs.readFile('./example.txt', 'utf-8', (err, data) => {
  if (err) {
    console.error(err);
  }
  fs.writeFile('./text-1.txt', data, (err) => {
    if (err) {
      console.log(err);
    }
  });
});
