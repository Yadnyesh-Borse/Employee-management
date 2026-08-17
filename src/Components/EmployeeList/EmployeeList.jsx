
import "./EmployeeList.css"
function EmployeeList({searchdata,onEditEmployee,onDeleteEmployee}) {
    
  return (
    <div className="employee-table-container">
  <table className="employee-table">
    <thead className="employee-table-head">
      <tr>
        <th>Id</th>
        <th>name</th>
        <th>email</th>
        <th>role</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody className="employee-table-body">
  {searchdata.map((emp) => {

    return (
      <tr key={emp.id}>
        <td>{emp.id}</td>
        <td>{emp.name}</td>
        <td>{emp.email}</td>
        <td>{emp.role}</td>
        <td>
          <button onClick={() => onEditEmployee(emp)} className="op-btns">
            Edit
          </button>
          <button onClick={()=>onDeleteEmployee(emp.id)} className="op-btns">
            Delete
          </button>
        </td>
      </tr>
    );
  })}
</tbody>
  </table>
</div>
  )
}

export default EmployeeList
