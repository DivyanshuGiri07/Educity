import React, { useEffect, useState } from 'react'
import { Link as ScrollLink } from "react-scroll"
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu_icon from '../../assets/menu-icon.png'


const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [mobileMenu, setMobileMenu] = useState(false);

  const toggleMenu = () => {
    setMobileMenu(!mobileMenu);
  }

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt="Logo" className="logo" />
      
      <ul className={mobileMenu ? 'show-mobile-menu' : 'hide-mobile-menu'}>
        <li><ScrollLink to="hero" smooth={true} duration={500} offset={0}>Home</ScrollLink></li>
        <li><ScrollLink to="program" smooth={true} duration={500} offset={-250}>Program</ScrollLink></li>
        <li><ScrollLink to="about" smooth={true} duration={500} offset={-150}>About Us</ScrollLink></li>
        <li><ScrollLink to="campus" smooth={true} duration={500} offset={-250}>Campus</ScrollLink></li>
        <li><ScrollLink to="testimonials" smooth={true} duration={500} offset={-250}>Testimonials</ScrollLink></li>
        <li><ScrollLink to="contact" smooth={true} duration={500} offset={-250}>
          <button className="btn">Contact Us</button>
        </ScrollLink></li>
      </ul>

      <img 
        src={menu_icon} 
        alt="menu" 
        className='menu-icon' 
        onClick={toggleMenu}
      />
    </nav>
  )
}

export default Navbar
