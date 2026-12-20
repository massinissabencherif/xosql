import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();
const products = client.db("marketplace").collection("products");

const documentObtenu = {
  _id: "product-1",
  stock: {
    quantity: 8,
  },
};

console.log(documentObtenu);

await products.updateOne(
  { _id: "product-1" },
  {
    $set: {
      "stock.quantity": 8,
    },
  },
);

await client.close();
