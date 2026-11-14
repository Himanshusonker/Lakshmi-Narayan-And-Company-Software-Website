import React from "react";
import { Link } from "react-router-dom";

const FooterAI = () => {

    return (
        <footer className="ai-main-footer">

            {/* =========================================================
                FOOTER TOP
            ========================================================= */}

            <div className="ai-footer-top">

                <div className="ai-footer-container">

                    {/* =================================================
                        COMPANY
                    ================================================= */}

                    <div className="ai-footer-company">

                        {/* LOGO */}

                        <Link to="/homeai" className="ai-footer-logo">

                            <div className="ai-footer-logo-symbol">
                                LN
                            </div>

                            <div className="ai-footer-logo-text">

                                <strong>
                                    LAKSHMI NARAYAN
                                </strong>

                                <span>
                                    AND COMPANY
                                </span>

                            </div>

                        </Link>


                        {/* DESCRIPTION */}

                        <p>
                            Building intelligent digital solutions with
                            Artificial Intelligence, automation and modern
                            software technologies.
                        </p>


                        {/* SOCIAL */}

                        <div className="ai-footer-social">

                            {/* LinkedIn */}

                            <a
                                href="https://www.linkedin.com/in/himanshu-sonker-153b03436/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                in
                            </a>


                            {/* Instagram */}

                            <a
                                href="https://www.instagram.com/lakshmi_narayan_and_company/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                            >
                                ig
                            </a>


                            {/* Facebook */}

                            <a
                                href="https://www.facebook.com/people/Lakshmi-Narayan-And-Company/61594406070268/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                            >
                                f
                            </a>


                            {/* X / Twitter */}

                            <a
                                href="https://x.com/LakshmiNarAndCo"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Twitter"
                            >
                                𝕏
                            </a>

                        </div>

                    </div>


                    {/* =================================================
                        COMPANY LINKS
                    ================================================= */}

                    <div className="ai-footer-column">

                        <h3>
                            Company
                        </h3>

                        {/* HOME */}

                        <Link to="/homeai">
                            Home
                        </Link>

                        {/* ABOUT */}

                        <Link to="/aboutai">
                            About
                        </Link>

                        {/* PROJECTS */}

                        <Link to="/projectsai">
                            Projects
                        </Link>

                        {/* PRICING */}

                        <Link to="/pricingai">
                            Pricing
                        </Link>

                        {/* CONTACT */}

                        <Link to="/contactai">
                            Contact
                        </Link>

                    </div>


                    {/* =================================================
                        SERVICES
                    ================================================= */}

                    <div className="ai-footer-column">

                        <h3>
                            Services
                        </h3>

                        <Link to="/servicesai">
                            AI Development
                        </Link>

                        <Link to="/servicesai">
                            Web Development
                        </Link>

                        <Link to="/servicesai">
                            Software Development
                        </Link>

                        <Link to="/servicesai">
                            Mobile App Development
                        </Link>

                        <Link to="/servicesai">
                            AI Automation
                        </Link>

                    </div>


                    {/* =================================================
                        AI SOLUTIONS
                    ================================================= */}

                    <div className="ai-footer-column">

                        <h3>
                            AI Solutions
                        </h3>

                        <Link to="/ai-solutions">
                            AI Chatbots
                        </Link>

                        <Link to="/ai-solutions">
                            Business Automation
                        </Link>

                        <Link to="/ai-solutions">
                            Document AI
                        </Link>

                        <Link to="/ai-solutions">
                            Customer Support AI
                        </Link>

                        <Link to="/ai-solutions">
                            Custom AI Solutions
                        </Link>

                    </div>


                {/* ================================================= 
                    RESOURCES 
                ================================================= */} 
                                
                                <div className="ai-footer-column"> 
                                    
                                    <h3> Resources </h3> 
                                    
                                    <Link to="/blogai"> Blog </Link> 
                                    
                                    <Link to="/faqai"> FAQ </Link> 
                                    
                                    <Link to="/technologiesai"> Technologies </Link> 
                                    
                                    <Link to="/seoai"> SEO </Link> 
                                    
                                    <Link to="/securityai"> Security </Link> 
                                    
                                </div>


                    {/* =================================================
                        GET IN TOUCH
                    ================================================= */}

                    <div className="ai-footer-column ai-footer-contact">

                        <h3>
                            Get In Touch
                        </h3>


                        {/* EMAIL */}

                        <div className="ai-contact-item">

                            <span className="ai-contact-icon">
                                ✉
                            </span>

                            <div>

                                <small>
                                    Email
                                </small>

                                <a
                                    href="mailto:infolakshminarayanandco@gmail.com"
                                >
                                    infolakshminarayanandco@gmail.com
                                </a>

                            </div>

                        </div>


                        {/* PHONE */}

                        <div className="ai-contact-item">

                            <span className="ai-contact-icon">
                                ☎
                            </span>

                            <div>

                                <small>
                                    Phone
                                </small>

                                <a href="tel:+919335187678">
                                    +91 9335187678
                                </a>

                            </div>

                        </div>


                        {/* LOCATION */}

                        <div className="ai-contact-item">

                            <span className="ai-contact-icon">
                                ◎
                            </span>

                            <div>

                                <small>
                                    Location
                                </small>

                                <p>
                                    Coolie Bazar, Kanpur 208001
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================================================
                FOOTER CTA
            ========================================================= */}

            <div className="ai-footer-cta">

                <div className="ai-footer-cta-container">

                    <div>

                        <span>
                            HAVE AN AI PROJECT IN MIND?
                        </span>

                        <h2>
                            Let's build something
                            amazing together.
                        </h2>

                    </div>


                    <Link
                        to="/contactai"
                        className="ai-footer-cta-button"
                    >
                        Start Your Project

                        <span>
                            →
                        </span>

                    </Link>

                </div>

            </div>


            {/* =========================================================
                FOOTER BOTTOM
            ========================================================= */}

            <div className="ai-footer-bottom">

                <div className="ai-footer-bottom-container">

                    <p>

                        © {new Date().getFullYear()}
                        {" "}
                        Lakshmi Narayan And Company.
                        All Rights Reserved.

                    </p>


                    <div className="ai-footer-legal">

                        <Link to="/privacy-policy">
                            Privacy Policy
                        </Link>

                        <Link to="/terms">
                            Terms & Conditions
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default FooterAI;