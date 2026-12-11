// db.createCollection("notfication", {
//   validator: {
//     $jsonSchema: {
//       required: ["name", "price"],
//       properties:{
//         name:{
//             bsonType: 'string',
//             description: 'name is required and must be a string'
//         },
//         price:{
//             bsonType:'number',
//             description:'must be a number and required'
//         }
//       }
//     },
//   },
//   validationAction: "error"
// });

// db.notification.insertOne({name: "notification 1", price: 100.00});




// db.runCommand({
//   collMod: "notification",
//   validator: {
//     $jsonSchema: {
//       required: ["name", "price", "author"],
//       properties: {
//         name: {
//           bsonType: "string",
//           description: "name is required and must be a string",
//         },
//         price: {
//           bsonType: "number",
//           description: "must be a number and required",
//         },

//         author: {
//             bsonType: "array",
//             description: "author is required and must be an array",
//             items: {
//                 bsonType: "object",
//                 required: ["name", "email"],
//                 properties: {
//                     name: {
//                         bsonType: "string",
//                     },
//                     email: {
//                         bsonType: "string",
//                     },
//                 },
//             },
//         },
//       },
    
// }}
// });


db.notification.insertOne({name: "notification 1", price:400, author:[{name: "author 1", email: "author1@example.com"}]});

db.notification.find()