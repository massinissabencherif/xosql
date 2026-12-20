import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);
await client.connect();
const products = client.db("marketplace").collection("products");

const result = await products
  .aggregate([
    { $unwind: "$variants" },
    {
      $match: {
        "variants.price": { $lt: 1600 },
        "variants.stock": { $gt: 0 },
      },
    },
    { $group: { _id: "$_id" } },
  ])
  .toArray();

console.log(result);

await client.close();
