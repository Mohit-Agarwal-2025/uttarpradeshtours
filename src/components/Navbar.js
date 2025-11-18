import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
    return (
        <>
        <nav className="navbar navbar-expand-lg bg-info">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/"><i className="fa-solid fa-route"></i> UP TOURS</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="/navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/aboutus">About Us</Link>
                        </li>
                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" to="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Destinations
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/agra">Agra</Link></li>
                                <li><Link className="dropdown-item" to="/fatehpursikri">Fatehpur Sikri</Link></li>
                                <li><Link className="dropdown-item" to="/lucknow">Lucknow</Link></li>
                                <li><Link className="dropdown-item" to="/varanasi">Varanasi</Link></li>
                                <li><Link className="dropdown-item" to="/mathura">Mathura</Link></li>

                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contactus">Contact Us</Link>
                        </li>
                    </ul>
                    <form className="d-flex" role="search">
                            <button className="btn btn-dark" type="button" data-bs-toggle="modal" data-bs-target="#exampleModal">Get Brochure</button>
                    </form>
                </div>
            </div>
        </nav>



        <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel"><i className="fa-solid fa-circle-info"></i> Get More Information</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <form>
                            <div className="mb-3">
                                <label for="exampleInputEmail1" className="form-label" >Email address</label>
                                <input type="email" className="form-control" placeholder="Enter your email address" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                            </div>
                            <div className="mb-3">
                                <label for="name" className="form-label">Name</label>
                                <input type="text" className="form-control" placeholder="Enter your name" id="name"/>
                            </div>
                            <div className="mb-3">
                                <label for="message" className="form-label">Message</label>
                                <textarea className="form-control" placeholder="Enter your message" name="text" id="text"></textarea>
                            </div>
                        </form>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-info">Submit</button>
                    </div>
                </div>
            </div>
        </div>

</>
    )
}

export default Navbar
