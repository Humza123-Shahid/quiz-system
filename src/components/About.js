import React from 'react'
import '../styles/AboutUs.css';
import { useNavigate } from 'react-router-dom';
import groupPic from '../images/group-pic-cls.webp';
const About = () => {
  const navigate = useNavigate();
  const handleClick = () => {
            navigate('/home')
  }
  return (
   <div className="about-us-container">
            <h1 className="about-us-title">About QuizSystem</h1>

            <div className="about-us-content">
                <div className="about-us-image-wrapper">
                    <img
                        src={groupPic}
                        alt="A team collaborating on a quiz"
                        className="about-us-image"
                    />
                </div>
                <div className="about-us-text">
                    <h2 className="about-us-tagline">Empowering Knowledge, One Question at a Time.</h2>

                    <p className="about-us-paragraph" style={{marginTop:"50px"}}>
                        Welcome to QuizSystem, your ultimate destination for engaging and interactive quizzes! Our mission is to make learning fun, accessible, and effective for everyone. Whether you're a student preparing for exams, a professional looking to sharpen your skills, or simply someone who loves a good challenge, QuizSystem is designed to ignite your curiosity and expand your knowledge.
                    </p>

                    <p className="about-us-paragraph">
                        At QuizSystem, we offer a diverse range of quizzes across various categories, including science, history, pop culture, technology, and more. Our questions are carefully curated to be both challenging and educational, providing instant feedback to help you understand and learn. With features like customizable quizzes, progress tracking, and competitive leaderboards, you can personalize your learning journey and see how you stack up against others.
                    </p>

                    <p className="about-us-paragraph">
                        We believe that learning should be an enjoyable and continuous process. That's why we're committed to constantly updating our content and enhancing our platform to provide the best possible quizzing experience. Join our growing community of learners and discover a new way to test your knowledge, explore new topics, and connect with others who share your passion for learning.
                    </p>

                    {/* Optional Call to Action */}
                    <button className="about-us-cta-button" onClick={handleClick}>
                        Ready to challenge yourself? Start your quiz now!
                    </button>
                </div>
            </div>
        </div>
  )
}

export default About
