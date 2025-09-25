import React from 'react'

function Header() {
    return (
        <>
            <div className="bg-black text-white py-4">
                <div className="d-flex justify-content-center gap-5">
                    <a href="#home" className="text-white text-decoration-none fs-5">
                        Home
                    </a>
                    <a href="#about" className="text-white text-decoration-none fs-5">
                        About
                    </a>
                    <a href="#gallery" className="text-white text-decoration-none fs-5">
                        Gallery
                    </a>
                    <a href="#contact" className="text-white text-decoration-none fs-5">
                        Contact
                    </a>
                </div>
            </div>

        </>
    );
}

export default Header