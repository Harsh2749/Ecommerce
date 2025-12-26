import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Smartphone XYZ",
    price: 15000,
    description: "Latest smartphone with all new features.",
    image: "https://via.placeholder.com/200x150.png?text=Smartphone+XYZ",
    category: "Electronics",
    countInStock: 20,
    user: "64a1b2c3d4e5f67890123456", 
  },
  {
    name: "Wireless Headphones",
    price: 3000,
    description: "Noise cancelling wireless headphones.",
    image: "https://via.placeholder.com/200x150.png?text=Wireless+Headphones",
    category: "Accessories",
    countInStock: 15,
    user: "64a1b2c3d4e5f67890123456",
  },
  {
    name: "Gaming Laptop",
    price: 75000,
    description: "High performance gaming laptop.",
    image: "https://via.placeholder.com/200x150.png?text=Gaming+Laptop",
    category: "Computers",
    countInStock: 10,
    user: "64a1b2c3d4e5f67890123456",
  },
   {
    name: "Smart Light Bulb",
    price: 800,
    description: "WiFi-enabled smart light bulb with color control.",
    image: "https://via.placeholder.com/200x150.png?text=Smart+Light+Bulb",
    category: "Home Automation",
    countInStock: 70,
    user: "64a1b2c3d4e5f67890123456",
  },
  {
    name: "Action Camera",
    price: 10000,
    description: "Waterproof action camera with 4K recording.",
    image: "https://via.placeholder.com/200x150.png?text=Action+Camera",
    category: "Photography",
    countInStock: 12,
    user: "64a1b2c3d4e5f67890123456",
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany(); 
    await Product.insertMany(products);
    console.log("Products added successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
  
};

seedProducts();
