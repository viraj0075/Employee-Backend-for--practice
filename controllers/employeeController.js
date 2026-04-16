import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import { query } from "../utils/connectDB.js";
import {
  createEmployeeQuery,
  createEmployeeTableQuery,
  deleteFromEmployeeQuery,
  updateFromEmployeeQuery,
  getAllEmployeeQuery,
  getEmployeeByIdQuery,
  createRoleQuery,
} from "../utils/sqlQueries.js";

const getAllEmployees = async (req, res) => {
  try {
    const response = await query(`select to_regclass('employee_details')`);

    if (!response.rows[0].to_regclass) {
      await query(createRoleQuery);
      await query(createEmployeeTableQuery);
    }
    const { rows } = await query(getAllEmployeeQuery);
    console.log(rows);

    if (!rows.length) {
      throw new ApiError(404, "No employees found");
    }

    return res
      .status(200)
      .json(new ApiResponse(200, rows, "Emploees fetched successfully."));
  } catch (err) {
    console.log("Error for getting all employees", err.message);
  }
};

const createEmployee = async (req, res) => {
  try {
    const { name, email, age, role, salary } = req.body;
    const response = await query(createEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
    ]);
    return res
      .status(200)
      .json(
        new ApiResponse(200, response.rows, "Employee created successfully."),
      );
  } catch (err) {
    console.log("Error for creating employee", err.message);
  }
};

const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError(400, "Please provide employee id");
    }
    const response = await query(getEmployeeByIdQuery, [id]);
    if (!response.rows.length) {
      throw new ApiError(404, "Employee not found");
    }
    return res
      .status(200)
      .json(
        new ApiResponse(200, response.rows, "Employee fetched successfully."),
      );
  } catch (err) {
    console.log("Error for getting employee by id", err.message);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const { name, email, age, role, salary } = req.body;
    const { id } = req.params;
    if (!id) {
      throw new ApiError(400, "Please provide employee id");
    }
    const response = await query(updateFromEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
      id,
    ]);

    return res
      .status(200)
      .json(
        new ApiResponse(200, response.rows, "Employee updated successfully."),
      );
  } catch (err) {
    console.log("Error for updating employee", err.message);
    if (err instanceof ApiError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError(400, "Please provide employee id");
    }
    const response = await query(deleteFromEmployeeQuery, [id]);
    return res
      .status(200)
      .json(
        new ApiResponse(200, response.rows, "Employee deleted successfully."),
      );
  } catch (err) {
    console.log("Error for deleting employee", err.message);
  }
};

export {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
