import mongoose from "mongoose";
const studentSchema = mongoose.Schema({
  numUnique: {
    type: String,
    unique: true,
    required: true,
    minlength: 6,
    max_length: 6,
  },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  niveau: { type: String, required: true, minlength: 3, max_length: 4 },
  age: { type: Number, required: true },
}, {timestamps  : true});

const Student = mongoose.model("Student", studentSchema);
export default Student;
