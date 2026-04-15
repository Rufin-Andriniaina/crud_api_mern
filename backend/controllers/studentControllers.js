import mongoose from "mongoose";
import Student from "../models/studentModels.js";
import { error } from "node:console";

export const getAllStudent = async (req, res) => {
  try {
    const student = await Student.find({});
    return res.status(200).json(student);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const createStudent = async (req, res) => {
  const { numUnique, nom, prenom, niveau, age } = req.body;
  try {
    let emptyFields = [];
    if (!numUnique) {
      emptyFields.push("numUnique");
    }
    if (!nom) {
      emptyFields.push("nom");
    }
    if (!prenom) {
      emptyFields.push("prenom");
    }
    if (!niveau) {
      emptyFields.push("niveau");
    }
    if (!age) {
      emptyFields.push("age");
    }

    if (emptyFields.length > 0) {
      return res
        .status(400)
        .json({ error: "Tous les champs sont obligatoires", emptyFields });
    }

    const student = await Student.create({
      numUnique,
      nom,
      prenom,
      niveau,
      age,
    });

    return res.status(200).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: "Numéro déjà utilisé",
        emptyFields: ["numUnique"],
      });
    }
    return res.status(400).json({ error: error.message });
  }
};

export const getOneStudent = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "ID n'est pas valide" });
    }
    const student = await Student.findById(id);

    if (!student) {
      return res.status(400).json("L'étudiant n'existe pas");
    }
    return res.status(200).json(student);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "ID n'est pas valide" });
    }
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(400).json("L'étudiant n'existe pas");
    }

    return res.status(200).json("L'étudiant est supprimé avec succès");
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const updateStudent = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "ID n'est pas valide" });
    }
    const student = await Student.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!student) {
      return res.status(400).json("L'étudiant n'existe pas");
    }
    return res.status(200).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: "NumUnique déjà utilisé",
        emptyFields: ["numUnique"],
      });
    }
    return res.status(400).json({ error: error.message });
  }
};
