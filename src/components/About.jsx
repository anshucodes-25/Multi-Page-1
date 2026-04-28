import React from 'react'
import Img2 from '../assets/img2.jpg'

const About = () => {
    return (
        <>
            <div className="about-container">
                <div className="about-text">
                    <h1>About This Project</h1>
                    <p>
                        This application allows users to explore GitHub profiles in a fast and intuitive way.
                        It leverages <strong>React Router v7 loaders</strong> to fetch data before rendering,
                        ensuring a smooth and seamless user experience.
                    </p>
                    <p>
                        Users can view essential profile details such as username, bio, repositories,
                        followers, and more — all presented in a clean and modern interface.
                    </p>
                    <p>
                        Built with performance and usability in mind, this project demonstrates efficient
                        data handling, dynamic routing, and responsive UI design.
                    </p>
                </div>

                <div className="about-image">
                    <img src={Img2} alt="About illustration" />
                </div>
            </div>
        </>
    )
}

export default About