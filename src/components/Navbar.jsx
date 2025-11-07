import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-5xl mx-auto px-6 py-4 flex justify-center md:justify-start gap-6">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `text-gray-700 font-medium hover:text-indigo-600 transition ${
                            isActive ? 'text-indigo-600' : ''
                        }`
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/pastes"
                    className={({ isActive }) =>
                        `text-gray-700 font-medium hover:text-indigo-600 transition ${
                            isActive ? 'text-indigo-600' : ''
                        }`
                    }
                >
                    All Pastes
                </NavLink>
            </div>
        </nav>
    )
}

export default Navbar
