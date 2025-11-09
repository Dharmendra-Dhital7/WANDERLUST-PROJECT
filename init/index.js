
const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");


const MONGO_URL = "mongodb://127.0.0.1:27017/pracWanderlust";

main()
.then(()=>{
    console.log("Connected to Db");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async()=>{
  await  Listing.deleteMany({});
  await Listing.insertMany(initData.data);
  console.log("Data was initialized successfully!")
}

initDB();