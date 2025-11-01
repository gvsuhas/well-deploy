import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logoapp} alt="" />
            <p>At Wellbite, we believe that good health starts with great food. Our mission is to craft nutritious, delicious meals that make healthy living simple and enjoyable for everyone. Using only fresh, high-quality ingredients, we bring you a menu designed to nourish your body and satisfy your taste buds in healthy way. </p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91 7207115593</li>
                <li>+91 8790538384</li>
                <li>contact@Wellbite.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2025 © Wellbite.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
