use mydb

db.items.insertMany([
    {name:"Amna",age :19 ,education:"undergraduate"},
    {name:"Iqra",age : 20 ,education:"undergraduate"},
    {name:"Sibgha",age : 21 ,education:"undergraduate"},
    {name:"Samra", age: 20,education:"undergraduate"},
    {name:"Ano",age:23,education:"Near to Graduate..."}
])

db.items.find({age:{$gt:20},education:"Near to Graduate..."})

db.items.updateOne({name:"Samra"},{$set:{name:"Muskan"}})