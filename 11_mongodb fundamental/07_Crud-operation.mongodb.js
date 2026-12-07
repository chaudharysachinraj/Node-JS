// 1. Create (Insert Data)
// db.students.insertOne({
//     name: "Sachin",
//     age: 20,
//     course: "BCA",
//     city: "Gurgaon"
// });

// db.students.insertMany([
//   { name: "Ram", age: 1 },
//   { name: "Shyam", age: 2 },
//   { name: "Motu", age: 3 },
//   { name: "Mohan", age: 4 },
//   { name: "Manan", age: 5 },
//   { name: "Lokesh", age: 6 },
//   { name: "Goli", age: 7 },
//   { name: "Pinku", age: 7 },
//   { name: "Mathur", age: 8 },
//   { name: "Ayush", age: 9 },
//   { name: "Amit", age: 10 },
//   { name: "Tom", age: 11 },
//   { name: "Ajay", age: 12 },
//   { name: "Tappu", age: 13 },
//   { name: "Anuj", age: 13 },
//   { name: "Tim", age: 1 },
//   { name: "Sam", age: 2 },
//   { name: "Patlu", age: 3 },
//   { name: "Bilal", age: 4 },
//   { name: "Tarak", age: 5 }
// ]);



// 2. Read (Find Data)
// db.students.find()
// db.students.findOne()
// db.students.find({age:3})
// db.students.findOne({age:3})
// db.students.find().count()
// db.students.find().forEach((x) => {printjson(x)})
// db.students.find().limit(3)
// db.students.find({age:13})
// db.students.find({age:{$lt:5}})
// db.students.find({age:{$gt:10}})
// db.students.find({age:{$gt:5, $lt:10}})
// db.students.find().toArray()



// 3. Update (Modify Data)
// db.students.updateOne({name:"Sachin"}, {$set:{age:21}})
// db.students.find()
// db.students.updateMany({age:13}, {$set:{age:12}})



//4. Delete (Remove Data)
// db.students.deleteOne({name:"Sachin"})  
// db.students.deleteMany({age:12})

db.students.deleteMany({})
db.students.find()