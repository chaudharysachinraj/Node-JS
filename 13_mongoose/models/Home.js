const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
    houseName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    photoUrl: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
})

// module.exports = class Home {
//     constructor(houseName, price, location, rating, photoUrl, description, _id){
//         this
//         this.houseName = houseName;
//         this.price = price;
//         this.location = location;
//         this.rating = rating;
//         this.photoUrl = photoUrl;
//         this.description = description;
//         if(_id){
//             this._id = new ObjectId(String(_id));
//         }
//     }
 
    
// }
