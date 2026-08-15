
import "./EmployeeList.css"
function EmployeeList({employeedata}) {
    
  return (
    <div className="employee-table-container">
  <table className="employee-table">
    <thead className="employee-table-head">
      <tr>
        <th>Id</th>
        <th>name</th>
        <th>email</th>
        <th>role</th>
      </tr>
    </thead>

    <tbody className="employee-table-body">
      {employeedata.map((emp) => (
        <tr key={emp.id}>
          <td>{emp.id}</td>
          <td>{emp.name}</td>
          <td>{emp.email}</td>
          <td>{emp.role}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
  )
}

export default EmployeeList
