 const express = require("express");
 const path=require("path")
 const app= express();
 const bodyparser=require("body-parser")
// getting-started.js
const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/loginInfo');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
const port=3000;

const contactSchema = new mongoose.Schema({
  email: String,
  pass: String
});

const contact = mongoose.model('contact', contactSchema);


//for serving static files
//express stuff
app.use('/static',express.static('static'))
app.use(express.urlencoded())

//pug stuff
app.set('view engine ', 'pug')    //set template engin as pug
// set view directory
app.set('views',path.join(__dirname,'views'))

//endpoints
app.get('/',(req,res)=>{
   const params={}
   res.status(200).render('home.pug',params)
})

app.get('/login',(req,res)=>{
   const params={}
   res.status(200).render('contact.pug',params)
})

app.get('/home',(req,res)=>{
   const params={}
   res.status(200).render('home.pug',params)
})

app.post('/login', (req, res) => { // <-- Yahan async ki zaroorat nahi
   var mydata = new contact(req.body);
   
   // Humne await hata diya, ab sirf .then() chalega
   mydata.save().then(() => {
      res.send("This item has been sent to the database");
   }).catch(() => {
      res.status(400).send("Item wouldn't send");
   });
});



 app.listen(port,()=>{
    console.log(`The application startes successfully on port ${port}`)
 })