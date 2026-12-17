const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // .env file-a load panna

const app = express();
app.use(cors());
app.use(express.json());

// .env file-la irunthu connection string edukum
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Backend Connected to MongoDB Database!"))
  .catch((err) => console.log("DB Connection Error:", err));

// Database Schemas
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  offer: String,
  image: String,
});

const OrderSchema = new mongoose.Schema({
  orderId: String,
  productName: String,
  price: Number,
  customerName: String,
  status: { type: String, default: "Confirmed" },
});

const Product = mongoose.model("Product", ProductSchema);
const Order = mongoose.model("Order", OrderSchema);

// --- PRODUCT ROUTES ---
app.get("/products", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

app.post("/products", async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json(newProduct);
});

app.put("/products/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// --- ORDER ROUTES ---
app.post("/orders", async (req, res) => {
  const newOrder = new Order(req.body);
  await newOrder.save();
  res.json(newOrder);
});

app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

app.put("/orders/:id", async (req, res) => {
  const updatedOrder = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updatedOrder);
});

app.listen(1000, () => {
  console.log("Backend Server running on http://localhost:1000");
});










// const express = require('express');
// const cors = require("cors");
// require("dotenv").config();
// const mongoose = require('mongoose');

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());


// const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

// mongoose.connect(mongoURI)
//   .then(() => console.log("MongoDB is connected"))
//   .catch((error) => console.log("MongoDB Error:", error));


// const registerSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   password: String,
//   phone: String,
//   gender: String
// });

// const RegisterUser = mongoose.model("RegisterUser", registerSchema);


// app.post('/register', async (req, res) => {
//   try {
//     const newUser = await RegisterUser.create(req.body);
//     console.log("", newUser);
//     res.json({ message: "Registration Successful!" });
//   } catch (error) {
//     console.log(error);
//   }
// });
//  app.get('/register',async(req,res)=>{
//   const newUser=await RegisterUser.find();
//   res.send(newUser)
//  })
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });









// const express = require('express');
// const cors = require("cors");
// require("dotenv").config();
// const mongoose = require('mongoose');

// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());

// const Database = [
//   {
//     "orderId": "101",
//     "orderLocation": "Rasipuram",
//     "orderStatus": "Confirmed",
//     "orderPayment": "Online",
//     "orderPrice": "1000",
//     "orderName": "Mouni",
//     "orderContact": "1234567890",
//     "orderDate": "01/01/2027",
//     "orderTime": "2:00 PM",
//     "shippedDate": "02/01/2027",
//     "shippedTime": "1:00 PM",
//     "deliveredTime": "4:00 PM",
//     "deliveredDate": "05/01/2027",
//     "shipmentLocation": "Coimbatore",
//     "transitLocation": "Rasipuram",
//     "transitTime": "1:00 PM",
//     "transitDate": "04/01/2027",
//     "orderProduct": "Mobile",
//     "productImg": "",
//   },
//   {
//     "orderId": "102",
//     "orderLocation": "Rasipuram",
//     "orderStatus": "Confirmed",
//     "orderPayment": "Online",
//     "orderPrice": "1000",
//     "orderName": "Mouni",
//     "orderContact": "1234567890",
//     "orderDate": "01/01/2027",
//     "orderTime": "2:00 PM",
//     "shippedDate": "02/01/2027",
//     "shippedTime": "1:00 PM",
//     "deliveredTime": "4:00 PM",
//     "deliveredDate": "05/01/2027",
//     "shipmentLocation": "Coimbatore",
//     "transitLocation": "Rasipuram",
//     "transitTime": "1:00 PM",
//     "transitDate": "04/01/2027",
//     "orderProduct": "Mobile",
//     "productImg": "",
//   },
//   {
//     "orderId": "103",
//     "orderLocation": "Rasipuram",
//     "orderStatus": "Confirmed",
//     "orderPayment": "Online",
//     "orderPrice": "1000",
//     "orderName": "Mouni",
//     "orderContact": "1234567890",
//     "orderDate": "01/01/2027",
//     "orderTime": "2:00 PM",
//     "shippedDate": "02/01/2027",
//     "shippedTime": "1:00 PM",
//     "deliveredTime": "4:00 PM",
//     "deliveredDate": "05/01/2027",
//     "shipmentLocation": "Coimbatore",
//     "transitLocation": "Rasipuram",
//     "transitTime": "1:00 PM",
//     "transitDate": "04/01/2027",
//     "orderProduct": "Mobile",
//     "productImg": "",
//   }
// ];

// app.get('/', (req, res) => {
//   res.json(Database);
// });

// app.post('/contact', (req, res) => {
//   console.log(req.body);
//   res.send(req.body);
// });

// const userSchema = new mongoose.Schema({
//   stud_id:{
//     type:Number,
//     required:false,
//     unique:true
//   },
//   name:{type:String,default:'name'},
//   email:{type:String,lowercase:false},
//   pass:Number,
//   status:Boolean
  
// });
// const Item = mongoose.model("Item", userSchema);

// const useSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   pass: Number
// });
// const Val = mongoose.model("Val", useSchema);

// app.post('/add', async (req, res) => {
//   const newItem = await Item.create(req.body);
//   res.json(newItem);
//   console.log(req.body);
// });

// // app.get('/add/:id',async(req,res)=>{
// //   const users=await Item.findOne({stud_id:req.params.id});
// //   res.send(users);
// // })
// app.get('/add/:id', async (req, res) => {
//   const users = await Item.findById(req.params.id);
//   res.send(users);
// })


// app.get('/add',async(req,res)=>{
//    const newItem=await Item.find();
//    res.send(newItem)
//   })
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB is connected"))
//   .catch((error) => console.log("MongoDB Error:", error));

// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
