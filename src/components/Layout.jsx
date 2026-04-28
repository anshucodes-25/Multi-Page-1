import React from 'react'
import Home from '../components/Home'
import About from '../components/About'
import Profile from "../components/Profile"
import { Link, Outlet } from 'react-router'

const Layout = () => {
    return (
        <>
            <div>
                <header>
                    <h1>My Shop</h1>

                    <nav>
                        <Link to={"/"}>Home</Link>
                        <Link to={"/about"}>About</Link>
                        <Link to={"/profile"} prefetch='intent' >Profile</Link>
                    </nav>
                </header>

                <main>
                    {/* outlet section */}
                    <Outlet/>

                </main>

                <footer>
                     <p>© 2025 My Shop</p>
                </footer>
            </div>
        </>
    )
}

export default Layout