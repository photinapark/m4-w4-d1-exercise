const mongoose = require('mongoose');

mongoose.set("strictQuery", true);
mongoose.connect('mongodb://localhost:27017/test'); //OR
//mongoose.connect('mongodb://127.0.0.1:27017/test');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  // we're connected!
});

//schema
const kittySchema = new mongoose.Schema({
  name: String    
});

//method
kittySchema.methods.speak = function () {
  const greeting = this.name
    ? "Meow name is " + this.name
    : "I don't have a name";
  console.log(greeting);
}

//model
const Kitten = mongoose.model('Kitten', kittySchema);

//objects or documents
const kitty1 = new Kitten({ name: 'fluffy' });
kitty1.speak(); // "Meow name is fluffy"

console.log(kitty1.name); // 'fluffy'
fluffy.speak(); // "Meow name is fluffy"