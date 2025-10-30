
const { MongoClient, ServerApiVersion } = require('mongodb');
const express = require('express');
const cors = require('cors')

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://firstUser:9qYzyJHiCiWbXvCh@cluster0.kc2s7sf.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
  res.send('Server is running successfully')
})

async function run() {
  try {

    await client.connect();

    const userDB = client.db("userDB");
    const userCollection = userDB.collection("users");

    app.get('/users',  async(req,res)=>{
      const cursor = userCollection.find();
      const result = await cursor.toArray();
      res.send(result)
    })

    app.post('/users', async (req, res) => {
      const newUser = req.body;
      const result = await userCollection.insertOne(newUser);
      res.send(result)
      console.log(
        `A document was inserted with the _id: ${result.insertedId}`,
      );

    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}
run().catch(console.dir);




// 9qYzyJHiCiWbXvCh
// firstUser

const users = [
  {
    "id": 1,
    "name": "Rahim Ahmed",
    "email": "rahim@example.com",
    "age": 25,
    "city": "Dhaka"
  },
  {
    "id": 2,
    "name": "Karim Hossain",
    "email": "karim@example.com",
    "age": 30,
    "city": "Chittagong"
  },
  {
    "id": 3,
    "name": "Amina Begum",
    "email": "amina@example.com",
    "age": 22,
    "city": "Khulna"
  },
  {
    "id": 4,
    "name": "Shamim Khan",
    "email": "shamim@example.com",
    "age": 28,
    "city": "Rajshahi"
  },
  {
    "id": 5,
    "name": "Nusrat Jahan",
    "email": "nusrat@example.com",
    "age": 27,
    "city": "Sylhet"
  },
  {
    "id": 6,
    "name": "Hasan Ali",
    "email": "hasan@example.com",
    "age": 35,
    "city": "Barishal"
  },
  {
    "id": 7,
    "name": "Rina Akter",
    "email": "rina@example.com",
    "age": 24,
    "city": "Rangpur"
  },
  {
    "id": 8,
    "name": "Tareq Islam",
    "email": "tareq@example.com",
    "age": 29,
    "city": "Mymensingh"
  },
  {
    "id": 9,
    "name": "Mitu Chowdhury",
    "email": "mitu@example.com",
    "age": 26,
    "city": "Gazipur"
  },
  {
    "id": 10,
    "name": "Sajid Rahman",
    "email": "sajid@example.com",
    "age": 31,
    "city": "Narayanganj"
  }
]

app.get('/user', (req, res) => {
  res.send(users);
})


app.listen(port, () => {
  console.log(`server is running at port ${port}`)
})