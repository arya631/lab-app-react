import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          Lab Entry App
        </Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/addlabentry">
            Add Lab Entry
          </Link>

          <Link className="nav-link" to="/viewlabentry">
            View Lab Entries
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default NavBar