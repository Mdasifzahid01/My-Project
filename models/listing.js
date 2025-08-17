const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review.js');

const listingSchema = new Schema( {
    title: {
        type:String,
        required: true,
    },
    description: String,
    image: {
        type:String,
        default: "https://tse2.mm.bing.net/th?id=OIP.f_Tc6kiy06jJw25ELJeSEQHaEo&pid=Api&P=0&h=180" ,
        set: (v) => v === "" ? "https://tse2.mm.bing.net/th?id=OIP.f_Tc6kiy06jJw25ELJeSEQHaEo&pid=Api&P=0&h=180" : v,
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
});


const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;