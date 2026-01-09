import express from 'express';
const router = express.Router();

import { 
  createNewPatient, 
  getAllPatients, 
  getPatientById, 
  upadatePatient, 
  deletePatient 
} from '../services/patientService.js';

/**
 * @route GET /patients
 * @description Get all patients
 * @returns {Array} 200 - List of patients
 * @example response - 200 - Example
 * [
 *   {
 *     "id": "621c7f80-cefb-47d5-b2b4-01f7c3f25b99",
 *     "patient_id": "P1002",
 *     "patient_name": "Jane Smith",
 *     "gender": "Female",
 *     "date_of_birth": "1990-09-28",
 *     "visit_date": "2023-01-05",
 *     "symptoms": "Cough and Sore Throat",
 *     "diagnosis": "Bronchitis",
 *     "medication": "Amoxicillin",
 *     "dosage": "500mg"
 *   }
 * ]
 */
router.get('/patients', async (req, res, next) => {
  try {
    const patients = await getAllPatients();
    res.status(200).json(patients);
  } catch (error) {
    next(error);
  }
});

/**
 * @route GET /patients/:id
 * @description Get a patient by ID
 * @param {string} id.path.required - Patient ID
 * @returns {Object} 200 - Patient object
 * @example response - 200 - Example
 * {
 *   "id": "621c7f80-cefb-47d5-b2b4-01f7c3f25b99",
 *   "patient_id": "P1002",
 *   "patient_name": "Jane Smith",
 *   "gender": "Female",
 *   "date_of_birth": "1990-09-28",
 *   "visit_date": "2023-01-05",
 *   "symptoms": "Cough and Sore Throat",
 *   "diagnosis": "Bronchitis",
 *   "medication": "Amoxicillin",
 *   "dosage": "500mg"
 * }
 */
router.get('/patients/:id', async (req, res, next) => {
  try {
    const patient = await getPatientById(req.params.id);
    if (!patient) throw new Error('notfound');
    res.status(200).json(patient);
  } catch (error) {
    next(error);
  }
});

/**
 * @route POST /patients
 * @description Create a new patient
 * @param {Object} request.body.required - Patient data
 * @example request - Example
 * {
 *   "patient_id": "P1002",
 *   "patient_name": "Jane Smith",
 *   "gender": "Female",
 *   "date_of_birth": "1990-09-28",
 *   "visit_date": "2023-01-05",
 *   "symptoms": "Cough and Sore Throat",
 *   "diagnosis": "Bronchitis",
 *   "medication": "Amoxicillin",
 *   "dosage": "500mg"
 * }
 * @returns {Object} 201 - Created patient
 */
router.post('/patients', async (req, res, next) => {
  try {
    const patient = await createNewPatient(req.body);
    res.status(201).json(patient);
  } catch (error) {
    next(error);
  }
});

/**
 * @route PUT /patients/:id
 * @description Update a patient by ID
 * @param {string} id.path.required - Patient ID
 * @param {Object} request.body.required - Updated patient data
 * @example request - Example
 * {
 *   "symptoms": "Fever and Cough",
 *   "diagnosis": "Flu",
 *   "medication": "Paracetamol",
 *   "dosage": "500mg"
 * }
 * @returns {Object} 200 - Updated patient
 */
router.put('/patients/:id', async (req, res, next) => {
  try {
    const updatedPatient = await updatePatient(req.params.id, req.body);
    if (!updatedPatient) throw new Error('notfound');
    res.status(200).json(updatedPatient);
  } catch (error) {
    next(error);
  }
});

/**
 * @route DELETE /patients/:id
 * @description Delete a patient by ID
 * @param {string} id.path.required - Patient ID
 * @returns 204 - No content
 */
router.delete('/patients/:id', async (req, res, next) => {
  try {
    const deleted = await deletePatient(req.params.id);
    if (!deleted) throw new Error('notfound');
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
