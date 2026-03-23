const dotenv = require("dotenv");
const { connectToMongo } = require("./db");
const { Laptop } = require("./models/Laptop");

dotenv.config();

const seedData = [
  {
    "id": 1,
    "name": "Laptop Dell XPS 13",
    "category": "Laptop",
    "price": 2500,
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300",
    "stock": 5
  },
  {
    "id": 2,
    "name": "iPhone 14",
    "category": "Phone",
    "price": 1200,
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300",
    "stock": 10
  },
  {
    "id": 3,
    "name": "Samsung Galaxy S23",
    "category": "Phone",
    "price": 1100,
    "image": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300",
    "stock": 8
  },
  {
    "id": 4,
    "name": "MacBook Pro",
    "category": "Laptop",
    "price": 3000,
    "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300",
    "stock": 3
  }
];

async function run() {
  await connectToMongo(process.env.MONGODB_URI);
  await Laptop.deleteMany({});
  await Laptop.insertMany(seedData);
  process.stdout.write(`Đã seed ${seedData.length} sản phẩm.\n`);
  process.exit(0);
}

run().catch((e) => {
  process.stderr.write(`${e?.message || e}\n`);
  process.exit(1);
});

