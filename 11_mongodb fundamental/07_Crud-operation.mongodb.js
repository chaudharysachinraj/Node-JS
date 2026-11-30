// 1. Create (Insert Data)
db.students.insertOne({
    name: "Sachin",
    age: 20,
    course: "BCA",
    city: "Gurgaon"
});

// insertMany() – Inserts multiple documents.
db.students.insertMany([
    { name: "Rahul", age: 21, course: "BCA" },
    { name: "Aman", age: 22, course: "BBA" }
]);

// 3. Update (Modify Data)
// Update a single document
db.students.updateOne(
    { name: "Sachin" },
    { $set: { age: 21 } }
);





// 2. Read (Find Data)
// Find all students
db.students.find(); 


// Find students with age greater than 18
db.students.find({ age: { $gt: 18 } });


// CREATE
db.students.insertOne({
    name: "Sachin",
    age: 20,
    course: "BCA"
});

// READ
db.students.find();

// UPDATE
db.students.updateOne(
    { name: "Sachin" },
    { $set: { age: 21 } }
);

// DELETE
db.students.deleteOne({
    name: "Sachin"
});