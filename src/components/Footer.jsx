import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaPhone } from "react-icons/fa";

function Footer() {
    return (
        <>
            <div className="bg-black text-white py-4 ">

                {/* Contact*/}
                <div className="text-center mb-2">
                    <p className="m-0">
                        <FaPhone className="me-2" /> +91 98765 43210
                    </p>
                    <p className="m-0">
                        <FaEnvelope className="me-2" /> clickphotography@email.com
                    </p>

                </div>


                {/* Copyright */}
                <p className="text-center m-0 mt-2">
                    © {new Date().getFullYear()} Click Photography. All rights reserved.
                </p>
                {/* Social Media Icons */}
                <div className="d-flex justify-content-center gap-4 mb-3">
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-white fs-5"
                    >
                        <FaFacebookF />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-white fs-5"
                    >
                        <FaInstagram />
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-white fs-5"
                    >
                        <FaTwitter />
                    </a>
                </div>
            </div>
        </>
    );
}

export default Footer;
