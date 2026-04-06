const fs = require('fs');

fs.readdir(__dirname, (err, files) => {
  //__dirname: 현재 파일 디렉토리, './': cwd
  if (err) {
    console.error(err);
    return;
  }
  console.log(files);
});
