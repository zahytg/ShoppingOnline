require('../utils/MongooseUtil');
const Models = require('./Models');

const AdminDAO = {

async selectByUsernameAndPassword(username , password) {
  console.log("Dữ liệu nhận được:", { username, password }); // Thêm dòng này
  const query = { username: username , password: password };
  const admin = await Models.Admin.findOne(query);
  console.log("Kết quả tìm kiếm:", admin); // Thêm dòng này
  return admin;

}

};

module.exports = AdminDAO;
