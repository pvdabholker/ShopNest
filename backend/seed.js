const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
dotenv.config();
const User = require("./model/User");
const Product = require("./model/Product");
const Order = require("./model/Order");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("Cleared existing data");

    // Create dummy users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    const users = await User.create([
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedPassword,
        role: "user",
        verified: true,
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: hashedPassword,
        role: "user",
        verified: true,
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword,
        role: "admin",
        verified: true,
      },
    ]);
    console.log("✓ Created 3 dummy users");

    // Create dummy products
    const products = await Product.create([
      {
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation",
        price: 5999,
        category: "Electronics",
        stock: 50,
        imageUrl:
          "https://via.placeholder.com/300x300?text=Headphones",
        rating: 4.5,
        numReviews: 24,
      },
      {
        name: "Smart Watch",
        description: "Feature-rich smartwatch with fitness tracking",
        price: 12999,
        category: "Electronics",
        stock: 30,
        imageUrl:
          "https://via.placeholder.com/300x300?text=SmartWatch",
        rating: 4.2,
        numReviews: 18,
      },
      {
        name: "USB-C Cable",
        description: "Durable USB-C charging cable, 2 meters",
        price: 399,
        category: "Accessories",
        stock: 100,
        imageUrl:
          "https://via.placeholder.com/300x300?text=USBCable",
        rating: 4.8,
        numReviews: 56,
      },
      {
        name: "Laptop Stand",
        description: "Adjustable aluminum laptop stand for better posture",
        price: 2499,
        category: "Accessories",
        stock: 45,
        imageUrl:
          "https://via.placeholder.com/300x300?text=LaptopStand",
        rating: 4.6,
        numReviews: 32,
      },
      {
        name: "Mechanical Keyboard",
        description: "RGB mechanical gaming keyboard with Cherry MX switches",
        price: 8999,
        category: "Electronics",
        stock: 25,
        imageUrl:
          "https://via.placeholder.com/300x300?text=Keyboard",
        rating: 4.7,
        numReviews: 41,
      },
    ]);
    console.log("✓ Created 5 dummy products");

    // Create dummy orders
    const orders = await Order.create([
      {
        user: users[0]._id,
        items: [
          {
            productId: products[0]._id,
            qty: 1,
            price: products[0].price,
          },
          {
            productId: products[2]._id,
            qty: 2,
            price: products[2].price,
          },
        ],
        totalAmount: products[0].price + products[2].price * 2,
        address: {
          fullName: "John Doe",
          street: "123 Main Street",
          city: "New York",
          postalCode: "10001",
          country: "USA",
        },
        paymentId: "mock_payment_001",
        status: "delivered",
      },
      {
        user: users[1]._id,
        items: [
          {
            productId: products[1]._id,
            qty: 1,
            price: products[1].price,
          },
        ],
        totalAmount: products[1].price,
        address: {
          fullName: "Jane Smith",
          street: "456 Oak Avenue",
          city: "Los Angeles",
          postalCode: "90001",
          country: "USA",
        },
        paymentId: "mock_payment_002",
        status: "shipped",
      },
      {
        user: users[0]._id,
        items: [
          {
            productId: products[4]._id,
            qty: 1,
            price: products[4].price,
          },
        ],
        totalAmount: products[4].price,
        address: {
          fullName: "John Doe",
          street: "123 Main Street",
          city: "New York",
          postalCode: "10001",
          country: "USA",
        },
        paymentId: "mock_payment_003",
        status: "pending",
      },
    ]);
    console.log("✓ Created 3 dummy orders");

    console.log("\n✅ Database seeding completed successfully!");
    console.log("\nDummy Credentials:");
    console.log("User Email: john@example.com");
    console.log("Admin Email: admin@example.com");
    console.log("Password: password123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};
const main = async () => {
  await connectDB();
  await seedData();
};
main();
