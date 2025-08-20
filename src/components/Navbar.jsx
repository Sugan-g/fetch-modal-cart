import React from "react";
const Navbar = ({ cartCount, onCartClick }) => {
    return (
        <div className="p-4 mt-10 mx-auto max-w-7xl flex justify-between items-center">
            <h1 className='text-2xl font-bold text-center text-red-700 '>Fake Store</h1>
            <button onClick={onCartClick} className='rounded-lg bg-blue-400 px-4 py-2 font-bold text-white'>
                cart({cartCount})</button>
        </div>
    );
};

export default Navbar;