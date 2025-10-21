// const express = require("express");
// const router = express.Router();
// const { 
//   getAllProducts, 
//   getProductByCustomId, 
//   createProduct, 
//   getProductById, 
//   deleteProduct 
// } = require("../controllers/productController");

// // Lấy tất cả sản phẩm
// router.get("/", getAllProducts);

// // Lấy sản phẩm theo custom id (ưu tiên cụ thể trước)
// router.get("/custom/:id", getProductByCustomId);

// // Tạo sản phẩm mới
// router.post("/", createProduct);

// // Xoá sản phẩm theo _id MongoDB
// router.delete("/:id", deleteProduct);

// // Lấy sản phẩm theo _id (MongoDB)
// router.get("/:id", getProductById);

// module.exports = router;


const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload"); // 🔹 thêm upload multer

const { 
  getAllProducts, 
  getProductByCustomId, 
  getProductsByCategoryId,
  createProduct, 
  getProductById, 
  updateProduct,
  deleteProduct 
} = require("../controllers/productController");

// Lấy tất cả sản phẩm
router.get("/", getAllProducts);

// Lấy sản phẩm theo custom id (ưu tiên cụ thể trước)
router.get("/custom/:id", getProductByCustomId);

// Lấy sản phẩm theo category ID
router.get("/category/:categoryId", getProductsByCategoryId);

// ✅ Tạo sản phẩm mới kèm upload ảnh
router.post("/", upload.single("image"), createProduct);

// ✅ Cập nhật sản phẩm
router.put("/:id", updateProduct);

// Xoá sản phẩm theo _id MongoDB
router.delete("/:id", deleteProduct);

// Lấy sản phẩm theo _id (MongoDB)
router.get("/:id", getProductById);

module.exports = router;
