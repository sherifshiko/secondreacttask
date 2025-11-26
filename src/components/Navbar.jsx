import React, { Component } from 'react'
import Product from './Product';




export default class Navbar extends Component {

    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        };
    }

    toggleMenu = () => {
        this.setState({ isOpen: !this.state.isOpen });
    };


    render() {

        return <>

            <nav className="bg-gray-100 py-3 px-4 flex justify-around items-center">
                <a className="text-xl font-bold text-gray-800" href="#">Fake Store</a>
                <button className="md:hidden block text-gray-800 focus:outline-none" onClick={this.toggleMenu}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <div className={`${this.state.isOpen ? 'block' : 'hidden'}  w-1/2 justify-between  md:flex items-center space-x-4`}>
                    <ul className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 ">
                        <li>
                            <a className="text-gray-800 hover:align-text-bottom hover:text-fuchsia-600 transition-all" aria-current="page" href="#">Home</a>
                        </li>
                        <li>
                            <a className="text-gray-800 hover:text-blue-500" href="#">Product</a>
                        </li>
                    </ul>
                    <form className="flex space-x-2">
                        <input className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="search" placeholder="Search" aria-label="Search" />
                        <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg" type="submit">Search</button>
                    </form>
                </div>
            </nav>

        </>
    }
}




