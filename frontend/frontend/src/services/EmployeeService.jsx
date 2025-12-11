import axios from "axios";

const EMPLOYEE_API="http://localhost:9191/api/v1/employees";
class EmployeeService
{
    addEmployee(employee)
    {
        return axios.post(EMPLOYEE_API,employee);
    }
    getAllEmployees()
    {
        return axios.get(EMPLOYEE_API);
    }

    getEmployeeById(EmployeeId)
    {
        return axios.get(EMPLOYEE_API+"/"+EmployeeId);
    }
    updateEmployee(EmployeeId,employee)
    {
        return axios.put(EMPLOYEE_API+"/"+EmployeeId,employee);
    }
    deleteEmployee(employeeId)
   {
        return axios.delete(EMPLOYEE_API+'/'+employeeId);
    }

}
export default new EmployeeService();