import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {type: String, required: true},

    Isbn: {type: String, unique: true},

    authors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Author' }],

    status: {type: String,
    enum: ['in', 'out', ],
    default: 'in'

    }, 

    borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'student'},

    Issuedby: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    returnDate: {type: Date, default: null},

},
{timestamps: true});

export default mongoose.model("Book", bookSchema);