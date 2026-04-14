import React from 'react';
import "./HeroSection.css";

const HeroSection = () => {
    return (
        <div className='main-hero-section'>
            <div className='hero-text'>
                {/* <p>Welcome to</p> */}
                <h1>Shopify Tech Store</h1>
                <p id='lorem'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere tempore <br />quia ipsum explicabo. In inventore recusandae tempora minima atque vitae!</p>
                <div>
                    <button className="hero-btn">
                        See Catalogue
                    </button>
                </div>
            </div>

        </div>
    )
}

export default HeroSection
