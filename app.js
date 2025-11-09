
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/expressError");
// const { listingSchema } = require("./schema");


const MONGO_URL = "mongodb://127.0.0.1:27017/pracWanderlust";

main()
    .then(() => {
        console.log("Connected to Db");
    }).catch((err) => {
        console.log(err);
    });
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

//logging middleware:
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.path}`);
    next();
});


app.get("/", (req, res) => {
    res.send("Hi i am root.");
});

//validate functions:
// const validateListing = (req, res, next) => {
//     let { error } = listingSchema.validate(req.body);
//     if (error) {
//         let { errMsg } = error.details.map((el) => el.message).join(",")
//         throw new ExpressError(400, errMsg);
//     } else {
//         next();
//     }

// }

//Index route:
app.get("/listings", wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}));

//New Route:
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

//Show route:
app.get("/listings/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        throw new ExpressError(400, "Invalid Listing ID");
    }
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });
}));

//Create route:
app.post("/listings",  wrapAsync(async (req, res, next) => {
   if(!req.body.listing){
    throw new ExpressError(400, "Invalid Listing Data");
   }
   

   await newListing.save();
   res.redirect("/listings");
    
}));


//Edit route:
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
}));

//update route: 
app.put("/listings/:id", wrapAsync(async (req, res) => {
    if(!req.body.listing){
    throw new ExpressError(400, "Invalid Listing Data");
   }
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect("/listings");
}));

//Delete Route:
app.delete("/listings/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
}));

//404 error handler:


app.all("/*splat", (req, res, next)=>{
    next(new ExpressError(404, `Page not found! ${req.originalUrl} does not exist.`));
});


//Error handling middleware:
app.use((err, req, res, next)=>{
    let {statusCode, message} = err;
    if(!statusCode) statusCode = 500;
    if(!message) message = "Something went wrong!";
    
    res.status(statusCode).render("error.ejs", {message});
    // res.status(statusCode).send(message);
});

app.listen(8080, () => {
    console.log("Server is listening to port 8080");
});