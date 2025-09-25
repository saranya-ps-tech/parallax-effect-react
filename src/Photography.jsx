import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function Photography() {
    // Slider configuration with responsiveness
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3, // 3 images on desktop
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
        responsive: [
            {
                breakpoint: 992, // tablet
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 576, // mobile
                settings: { slidesToShow: 1 }
            }
        ]
    };

    const images = [
        "http://www.pixelstalk.net/wp-content/uploads/2016/03/Beautiful-Nature-wallpaper-background-free.jpg",
        "https://wallpaperaccess.com/full/1313667.jpg",
        "http://wallup.net/wp-content/uploads/2016/01/214916-animals-wildlife-nature-jaguars.jpg",
        "https://wallpapercave.com/wp/wp3776959.jpg",
        "http://getwallpapers.com/wallpaper/full/3/2/8/864231-free-download-beautiful-babies-wallpapers-2018-2560x1600-iphone.jpg"
    ];

    return (
        <>
            {/* Home */}
            <section
                id="home"
                className="d-flex justify-content-center align-items-center text-white"
                style={{
                    height: "100vh",
                    backgroundImage: "url('https://wallpaperaccess.com/full/1640184.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed"
                }}
            >
                <div className="text-center bg-dark bg-opacity-50 p-4 rounded">
                    <h1 className="display-3 fw-bold">Click Photography</h1>
                    <p className="fs-5">Freezing the Moments and Creating Memories!!!</p>
                </div>
            </section>

            {/* About*/}
            <section
                id="about"
                className="d-flex justify-content-center align-items-center text-white"
                style={{
                    height: "100vh",
                    backgroundImage:
                        "url('https://assets.entrepreneur.com/content/3x2/2000/20191009140007-GettyImages-1053962188.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed"
                }}
            >
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-7"></div>

                        <div className="col-md-5 p-4 text-light bg-dark bg-opacity-25 rounded">
                            <h1 className="mb-4 text-center">About Us</h1>
                            <p>
                                At Click Photography, we believe every picture tells a story worth remembering. Our passion lies in capturing life’s most beautiful moments — from candid smiles and soulful portraits to breathtaking landscapes and timeless events.
                            </p>
                            <p>
                                With an eye for detail and creativity, we turn ordinary moments into extraordinary memories. Whether it’s a wedding, family gathering, professional shoot, or a personal milestone, we ensure every click reflects emotions, authenticity, and artistry.
                            </p>
                            <p>
                                In the end, it’s not just about taking a picture — it’s about freezing moments, emotions, and stories into frames that last a lifetime.
                            </p>
                            <p>✨ Click. Capture. Cherish..</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section with slider */}
            <section
                id="gallery"
                className="d-flex justify-content-center align-items-center bg-light py-5"
                style={{
                    minHeight: "100vh", backgroundImage: "url('https://www.pixelstalk.net/wp-content/uploads/images1/Best-Camera-backgrounds-hd-download.jpg')", backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed"
                }}
            >
                <div className="container text-center text-light">
                    <h1 className="mb-4 text-light">Gallery</h1>
                    <Slider {...settings}>
                        {images.map((img, index) => (
                            <div key={index} className="px-2">
                                <img
                                    src={img}
                                    alt={`Gallery ${index + 1}`}
                                    className="img-fluid rounded mx-auto d-block"
                                    style={{ maxHeight: "400px", objectFit: "cover" }}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>
            </section>
        </>
    );
}

export default Photography;
