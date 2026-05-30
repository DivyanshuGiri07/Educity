import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div>
      <div className='about'>
        <div className="about-left">
            <img src={about_img} alt='' className='about-img'/>
            <img src={play_icon} alt='' className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nuturing Tommorow's Leaders Today</h2>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Hic ullam, blanditiis suscipit possimus distinctio quis libero nobis quisquam facilis natus a, beatae fuga temporibus doloribus laborum ab! Animi, odit quod!</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure, recusandae a? Earum repellendus illum veritatis repudiandae pariatur explicabo voluptas? Facilis magni quasi officiis repellat cumque accusantium in corrupti dolorem est?</p>
        </div>

      </div>
    </div>
  )
}

export default About
