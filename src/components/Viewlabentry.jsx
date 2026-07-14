import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import axios from 'axios'

const ViewLabEntry = () => {
  const [data, changeData] = useState([])

  const fetchData = () => {
    axios
      .get("http://localhost:3000/view-lab-entry")
      .then((response) => {
        changeData(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <h2 className="text-center mb-4">View All Lab Entries</h2>

        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Course</th>
                <th>System Number</th>
                <th>Login Time</th>
                <th>Logout Time</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {data.map((value, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{value.name}</td>
                  <td>{value.dept}</td>
                  <td>{value.sem}</td>
                  <td>{value.course}</td>
                  <td>{value.systemNumber}</td>
                  <td>{value.loginTime}</td>
                  <td>{value.logoutTime}</td>
                  <td>{value.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Viewlabentry