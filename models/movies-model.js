const {Schema} = require('mongoose');

const mongoose = require('mongoose');


//Schema
const MovieSchema = new mongoose.Schema({
    title: {
        type:String,
        required:true,
        maxlength:200 },
    kindaGoesHard: {
        type: Boolean,
        required:false },
    star: {
        type:String,
         maxlength:50 },
    posterUrl: 
    {
        type:String,
         maxlength:100 }, 
    imdbLink: {
        type:String,
         maxlength:100 },
    description: {
        type:String,
         maxlength:100 }
});

// model setup
const Movie = mongoose.model("Movie", MovieSchema);


//export this model

module.exports= Movie