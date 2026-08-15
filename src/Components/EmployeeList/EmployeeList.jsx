
import "./EmployeeList.css"
function EmployeeList() {
    const Employeedata=[
        {
            id:101,
            name:"Yadnyesh Borse",
            email:"yanyesh123@gmail.com",
            role:"Frontend Developer"
        },
        {
            id:102,
            name:"Gauri Borse",
            email:"gauri123@gmail.com",
            role:"Backend Developer"
        },
        {
            id:103,
            name:"Gaurav Borse",
            email:"gaurav123@gmail.com",
            role:"API Developer"
        },

    ]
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
      {Employeedata.map((emp) => (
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
