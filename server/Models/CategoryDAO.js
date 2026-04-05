require('../utils/MongooseUtil');
const Models = require('./Models');
const mongoose = require('mongoose');

const CategoryDAO = {
    async selectAll() {
        const query = {};
        const categories = await Models.Category.find(query).exec();
        return categories;
    },
    async selectByID(_id) {
    const category = await Models.Category.findById(_id).exec();
    return category;
    },
    async insert(category) {
        category._id = new mongoose.Types.ObjectId(); 
        const result = await Models.Category.create(category);
        return result;
    },
    async update(category) {
        const newvalues = { name: category.name }; // Giá trị mới cần cập nhật 
        const result = await Models.Category.findByIdAndUpdate(category.id, newvalues, { new: true }); // Cập nhật và trả về dữ liệu mới 
        return result;
    },
    async delete(_id) {
        const result = await Models.Category.findByIdAndDelete(_id); // Thực hiện xóa theo ID
        return result; // Trả về kết quả sau khi xóa
  }
};
module.exports = CategoryDAO;