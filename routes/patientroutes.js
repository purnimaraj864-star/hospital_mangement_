const express = require("express");
const router = express.Router();

const patientController = require("../controllers/patientcontroller.js");



router.get("/", patientController.home);

router.get("/getdata", patientController.getPatient);

router.get("/insertdata", patientController.insertPage);

router.post("/createdata", patientController.createPatient);

router.get("/edit/:userid", patientController.editPage);

router.post("/update/:userid", patientController.updatePatient);

router.get("/delete/:id", patientController.deletePatient);



module.exports = router; 