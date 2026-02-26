const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");

const MONGO_URL = process.env.ATLASDB_URL;
const OWNER_ID = "6970ca1534a569eda3133eb2";

async function seedDB() {
    await mongoose.connect(MONGO_URL);
    console.log("connected to DB");

    await Listing.deleteMany({});

    const listings = initData.data.map(obj => ({
        ...obj,
        owner: OWNER_ID
    }));

    await Listing.insertMany(listings);
    console.log("Listings seeded:", listings.length);

    await mongoose.connection.close();
}

seedDB();