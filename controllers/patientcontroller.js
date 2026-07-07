const mongoose = require("mongoose");
const Patient = require("../models/patient");

const patientcontroller = {

    
    home: (req, res) => {
        res.render("home");
    },

    
    getPatient: async (req, res) => {
        console.log("DB Name:", mongoose.connection.name);

        const allpatient = await Patient.find();

        console.log("Patient:", allpatient);

        res.render("patient", { allpatient });
    },
    
    insertPage: (req, res) => {
        res.render("form");
    },

    
    createPatient: async (req, res) => {
        console.log(req.body);

        const data = await Patient.create(req.body);

        console.log(data);

        res.redirect("/getdata");
    },

    
    editPage: async (req, res) => {
        const data = await Patient.findById(req.params.userid);
        res.render("edit", { data });
    },

   
    updatePatient: async (req, res) => {
        await Patient.findByIdAndUpdate(
            req.params.userid,
            req.body,
            {
                new: true
            }
        );

        res.redirect("/getdata");
    },

   
    deletePatient: async (req, res) => {
        await Patient.findByIdAndDelete(req.params.id);
        res.redirect("/getdata");
    }

};

module.exports = patientcontroller;