const mongoose = require('mongoose');
const MyConstants = require('./MyConstants');

// Tạo chuỗi kết nối từ các hằng số [cite: 391]
const uri = 'mongodb+srv://' + MyConstants.DB_USER + ':' + MyConstants.DB_PASS + '@' + MyConstants.DB_SERVER + '/' + MyConstants.DB_DATABASE;

// Kết nối mà không cần các tùy chọn cũ 
mongoose.connect(uri)
  .then(() => { 
    console.log('Connected to ' + MyConstants.DB_SERVER + '/' + MyConstants.DB_DATABASE); 
  })
  .catch((err) => { 
    console.error(err); 
  });