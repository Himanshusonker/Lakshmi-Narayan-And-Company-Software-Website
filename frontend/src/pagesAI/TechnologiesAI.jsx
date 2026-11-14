import React from "react";
import { Link } from "react-router-dom";

const TechnologiesAI = () => {

  const technologyCategories = [
    {
      icon: "🤖",
      title: "Artificial Intelligence",
      description:
        "Advanced AI technologies for intelligent applications, automation and business solutions.",
      technologies: [
        "OpenAI",
        "Generative AI",
        "AI Agents",
        "Machine Learning",
        "Natural Language Processing",
        "Computer Vision"
      ]
    },

    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "Modern frontend technologies for fast, responsive and engaging digital experiences.",
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Responsive UI"
      ]
    },

    {
      icon: "⚙️",
      title: "Backend Development",
      description:
        "Scalable backend technologies for APIs, business logic, authentication and enterprise applications.",
      technologies: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Authentication",
        "API Integration",
        "Server Architecture"
      ]
    },

    {
      icon: "🗄️",
      title: "Database Technologies",
      description:
        "Reliable database technologies for storing, managing and processing business data.",
      technologies: [
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Database Design",
        "Data Management",
        "Cloud Databases"
      ]
    },

    {
      icon: "📱",
      title: "Mobile Development",
      description:
        "Modern mobile technologies for powerful Android and iOS applications.",
      technologies: [
        "React Native",
        "Flutter",
        "Android",
        "iOS",
        "Mobile APIs",
        "Cross Platform Apps"
      ]
    },

    {
      icon: "☁️",
      title: "Cloud & DevOps",
      description:
        "Cloud and deployment technologies for scalable, secure and reliable applications.",
      technologies: [
        "AWS",
        "Google Cloud",
        "Microsoft Azure",
        "Docker",
        "Linux",
        "CI/CD"
      ]
    },

    {
      icon: "🔗",
      title: "API & Integration",
      description:
        "Connect your business systems with powerful APIs and third-party services.",
      technologies: [
        "REST API",
        "JSON",
        "Webhooks",
        "Payment APIs",
        "WhatsApp API",
        "Third Party APIs"
      ]
    },

    {
      icon: "🔐",
      title: "Security Technologies",
      description:
        "Security-focused technologies to protect applications, APIs and business information.",
      technologies: [
        "JWT",
        "HTTPS",
        "API Security",
        "Authentication",
        "Authorization",
        "Secure Data Handling"
      ]
    }
  ];

  return (
    <div className="technologies-ai-page">

      {/* =========================================================
          HERO SECTION
      ========================================================= */}

      <section className="technologies-ai-hero">

        <div className="technologies-ai-overlay"></div>

        <div className="technologies-ai-hero-content">

          <div className="technologies-ai-badge">
            ⚡ TECHNOLOGY STACK
          </div>

          <h1>
            Technologies We Use
          </h1>

          <p>
            Modern technologies powering AI, software, web and digital
            solutions for businesses.
          </p>

          <div className="technologies-ai-hero-buttons">

            <Link
              to="/contactai"
              className="technologies-ai-primary-btn"
            >
              Start Your Project →
            </Link>

            <Link
              to="/servicesai"
              className="technologies-ai-secondary-btn"
            >
              Explore Services
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================================
          INTRODUCTION
      ========================================================= */}

      <section className="technologies-ai-intro">

        <div className="technologies-ai-section-heading">

          <span>OUR TECHNOLOGY STACK</span>

          <h2>
            Built With Modern & Reliable Technologies
          </h2>

          <p>
            We combine artificial intelligence, modern web development,
            software engineering, mobile technologies, APIs, databases
            and cloud infrastructure to build scalable digital solutions.
          </p>

        </div>

        <div className="technologies-ai-stats">

          <div className="technology-stat">
            <strong>50+</strong>
            <span>Technologies</span>
          </div>

          <div className="technology-stat">
            <strong>8+</strong>
            <span>Technology Areas</span>
          </div>

          <div className="technology-stat">
            <strong>24/7</strong>
            <span>Digital Solutions</span>
          </div>

          <div className="technology-stat">
            <strong>∞</strong>
            <span>Possibilities</span>
          </div>

        </div>

      </section>


      {/* =========================================================
          TECHNOLOGY CARDS
      ========================================================= */}

      <section className="technologies-ai-stack">

        <div className="technologies-ai-section-heading">

          <span>TECHNOLOGIES</span>

          <h2>
            Explore Our Technology Stack
          </h2>

          <p>
            From AI and software development to cloud, mobile and security,
            we use technologies selected according to your project needs.
          </p>

        </div>


        <div className="technology-ai-grid">

          {technologyCategories.map((category, index) => (

            <div
              className="technology-ai-card"
              key={index}
            >

              <div className="technology-ai-icon">
                {category.icon}
              </div>

              <h3>
                {category.title}
              </h3>

              <p>
                {category.description}
              </p>

              <div className="technology-ai-list">

                {category.technologies.map((technology, techIndex) => (

                  <span key={techIndex}>
                    ✓ {technology}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =========================================================
          AI TECHNOLOGY SECTION
      ========================================================= */}

      <section className="technologies-ai-feature">

        <div className="technologies-ai-feature-content">

          <span className="feature-label">
            ARTIFICIAL INTELLIGENCE
          </span>

          <h2>
            Build Intelligent Solutions With AI
          </h2>

          <p>
            We use modern AI technologies to build intelligent chatbots,
            AI assistants, automation systems, document processing
            solutions, recommendation systems and custom AI applications.
          </p>

          <div className="feature-points">

            <div>
              <span>✓</span>
              AI Chatbots
            </div>

            <div>
              <span>✓</span>
              Business Automation
            </div>

            <div>
              <span>✓</span>
              AI Assistants
            </div>

            <div>
              <span>✓</span>
              Document AI
            </div>

            <div>
              <span>✓</span>
              Recommendation Systems
            </div>

            <div>
              <span>✓</span>
              Custom AI Solutions
            </div>

          </div>

          <Link
            to="/ai-solutions"
            className="feature-btn"
          >
            Explore AI Solutions →
          </Link>

        </div>

        <div className="technologies-ai-feature-visual">

          <div className="tech-orbit orbit-one">
            AI
          </div>

          <div className="tech-orbit orbit-two">
            API
          </div>

          <div className="tech-orbit orbit-three">
            ML
          </div>

          <div className="tech-core">
            <span>AI</span>
            <small>TECH</small>
          </div>

        </div>

      </section>


      {/* =========================================================
          DEVELOPMENT PROCESS
      ========================================================= */}

      <section className="technologies-ai-process">

        <div className="technologies-ai-section-heading">

          <span>HOW WE BUILD</span>

          <h2>
            Technology Meets Business Goals
          </h2>

          <p>
            We don't select technologies simply because they are popular.
            We choose the right stack according to performance, scalability,
            security and business requirements.
          </p>

        </div>


        <div className="tech-process-grid">

          <div className="tech-process-card">
            <div>01</div>
            <h3>Understand</h3>
            <p>
              We understand your business requirements and project goals.
            </p>
          </div>

          <div className="tech-process-card">
            <div>02</div>
            <h3>Plan</h3>
            <p>
              We select the appropriate architecture and technologies.
            </p>
          </div>

          <div className="tech-process-card">
            <div>03</div>
            <h3>Develop</h3>
            <p>
              Our team develops scalable and user-friendly digital solutions.
            </p>
          </div>

          <div className="tech-process-card">
            <div>04</div>
            <h3>Deploy</h3>
            <p>
              We test, deploy and optimize your application for production.
            </p>
          </div>

        </div>

      </section>


      {/* =========================================================
          CTA
      ========================================================= */}

      <section className="technologies-ai-cta">

        <div>

          <span>
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's Build Something Intelligent
          </h2>

          <p>
            Tell us about your idea and our team can help you choose
            the right technology stack for your project.
          </p>

          <Link
            to="/contactai"
            className="technologies-ai-cta-btn"
          >
            Talk To Our Team →
          </Link>

        </div>

      </section>

    </div>
  );
};

export default TechnologiesAI;
