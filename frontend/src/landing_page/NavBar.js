import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
    return (

        <nav class="navbar navbar-expand-lg navbar-light border-bottom sticky-top" style={{ backgroundColor: "#fff" }}>
            <div class="container-fluid">
                <Link class="navbar-brand" to="/"><img src="/media/images/logo.svg" alt="logo" style={{ height: "18px", width: "128px", marginLeft: "95px" }} /></Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
            </div>
            <div class="collapse navbar-collapse" id="navbarSupportedContent" style={{ marginRight: "100px", fontSize: "1.rem" }}>

                <form class="d-flex">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <Link class="nav-link" aria-current="page" to="/signup" style={{ textDecoration: "none", color: "#666", marginRight: "24px", marginTop: "1px", fontSize: "1.2rem" }}>Signup</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/about" style={{ textDecoration: "none", color: "#666", marginRight: "24px", fontSize: "1.2rem" }}>About</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="product" style={{ textDecoration: "none", color: "#666", marginRight: "24px", fontSize: "1.2rem" }}>Products</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/pricing" style={{ textDecoration: "none", color: "#666", marginRight: "24px", fontSize: "1.2rem" }}>Pricing</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/support" style={{ textDecoration: "none", color: "#666", marginRight: "24px", fontSize: "1.2rem" }}>Support</Link>
                        </li>
                    </ul>
                    <Link to="#" style={{ color: "black", textDecoration: "none", marginLeft: "10px", fontSize: "23px", marginTop: "7px", opacity: "0.8" }}> &#9776;</Link>
                </form>
            </div>

        </nav>

    );
}

export default NavBar;