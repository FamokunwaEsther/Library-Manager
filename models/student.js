const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {type: String, required: true},
    class: {type: String, required: true},
    bio: String,
    dob: Date,  
},
{timestamps: true});