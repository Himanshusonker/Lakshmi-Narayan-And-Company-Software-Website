import React, { useState } from "react";
import { Link } from "react-router-dom";

const faqData = [
  {
    category: "AI & Automation",
    questions: [
      {
        question: "What AI solutions does Lakshmi Narayan And Company provide?",
        answer:
          "We provide AI chatbots, business automation, document AI, customer support AI, recommendation systems, AI-powered software and custom AI solutions designed around your business requirements.",
      },
      {
        question: "Can AI be integrated into my existing website or software?",
        answer:
          "Yes. We can integrate AI into existing websites, web applications, mobile applications and business software through APIs, AI models, chatbots and custom automation workflows.",
      },
      {
        question: "Can you build a custom AI chatbot for my business?",
        answer:
          "Yes. We can develop custom AI chatbots for customer support, lead generation, FAQs, product assistance, internal knowledge bases and other business workflows.",
      },
    ],
  },
  {
    category: "Website & Software Development",
    questions: [
      {
        question: "Do you develop business websites?",
        answer:
          "Yes. We develop responsive and modern business websites with custom UI, SEO-friendly structure, contact forms, integrations and scalable backend functionality.",
      },
      {
        question: "Can you develop custom business software?",
        answer:
          "Yes. We develop custom software solutions including admin panels, dashboards, CRM-style systems, client portals, invoice systems, APIs and database-driven applications.",
      },
      {
        question: "Do you develop mobile applications?",
        answer:
          "Yes. We provide mobile application development solutions based on your business requirements and project scope.",
      },
    ],
  },
  {
    category: "Development Process",
    questions: [
      {
        question: "How does your project development process work?",
        answer:
          "Our general process includes requirement analysis, planning, UI/UX design, development, API and database integration, testing, deployment and post-launch support.",
      },
      {
        question: "How long does an AI or software project take?",
        answer:
          "Project duration depends on features, integrations, design complexity and business requirements. After understanding your project, we can provide a suitable development timeline.",
      },
      {
        question: "Can I request changes during development?",
        answer:
          "Yes. We discuss requirements and revisions during the development process so that the final product matches the agreed project scope.",
      },
    ],
  },
  {
    category: "Security & Support",
    questions: [
      {
        question: "Is security considered in AI and software development?",
        answer:
          "Yes. We follow practical security practices such as protected API endpoints, authentication, authorization, secure environment variables and appropriate access controls based on the project.",
      },
      {
        question: "Do you provide maintenance and support after launch?",
        answer:
          "Yes. Maintenance, updates, bug fixes, improvements and technical support can be provided according to the project's support requirements.",
      },
      {
        question: "Can you integrate third-party APIs and payment gateways?",
        answer:
          "Yes. We can integrate suitable third-party APIs, payment gateways, communication services, cloud services and other external platforms according to project requirements.",
      },
    ],
  },
];

const FAQAI = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const currentIndex = `${categoryIndex}-${questionIndex}`;

    setOpenIndex((prev) =>
      prev === currentIndex ? null : currentIndex
    );
  };

  return (
    <div className="faq-ai-page">

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="faq-ai-hero">
        <div className="faq-ai-hero-overlay"></div>

        <div className="faq-ai-hero-content">
          <span className="faq-ai-badge">
            <span className="faq-ai-badge-icon">?</span>
            AI FAQ & SUPPORT
          </span>

          <h1>
            Frequently Asked
            <span> Questions</span>
          </h1>

          <p>
            Find answers about AI solutions, automation, software,
            websites, mobile applications, security and our development
            process.
          </p>

          <div className="faq-ai-hero-buttons">
            <a href="#faq-list" className="faq-ai-primary-btn">
              Explore FAQs
              <span>→</span>
            </a>

            <Link to="/contactai" className="faq-ai-secondary-btn">
              Talk to Our AI Team
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO
      ========================================================== */}
      <section className="faq-ai-intro">
        <div className="faq-ai-section-heading">
          <span>SMART ANSWERS</span>
          <h2>
            Everything You Need
            <strong> To Know</strong>
          </h2>
          <p>
            Explore common questions about our AI-powered digital
            solutions and technology services.
          </p>
        </div>

        <div className="faq-ai-feature-grid">
          <div className="faq-ai-feature-card">
            <div className="faq-ai-feature-icon">🤖</div>
            <h3>AI Solutions</h3>
            <p>
              AI chatbots, automation, document AI and custom AI
              applications.
            </p>
          </div>

          <div className="faq-ai-feature-card">
            <div className="faq-ai-feature-icon">⚙️</div>
            <h3>Custom Software</h3>
            <p>
              Scalable software, dashboards, APIs and business
              applications.
            </p>
          </div>

          <div className="faq-ai-feature-card">
            <div className="faq-ai-feature-icon">🔐</div>
            <h3>Security</h3>
            <p>
              Practical security, authentication and protected
              application architecture.
            </p>
          </div>

          <div className="faq-ai-feature-card">
            <div className="faq-ai-feature-icon">🚀</div>
            <h3>Support</h3>
            <p>
              Development support, maintenance and improvements after
              project launch.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          FAQ LIST
      ========================================================== */}
      <section className="faq-ai-list-section" id="faq-list">
        <div className="faq-ai-section-heading">
          <span>FREQUENTLY ASKED QUESTIONS</span>
          <h2>
            Your Questions.
            <strong> Our Answers.</strong>
          </h2>
          <p>
            Browse the categories below to quickly find the information
            you need.
          </p>
        </div>

        <div className="faq-ai-categories">
          {faqData.map((category, categoryIndex) => (
            <div className="faq-ai-category" key={category.category}>

              <div className="faq-ai-category-title">
                <span className="faq-ai-category-number">
                  {String(categoryIndex + 1).padStart(2, "0")}
                </span>

                <h3>{category.category}</h3>
              </div>

              <div className="faq-ai-questions">
                {category.questions.map((item, questionIndex) => {
                  const currentIndex = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openIndex === currentIndex;

                  return (
                    <div
                      className={`faq-ai-item ${
                        isOpen ? "faq-ai-item-open" : ""
                      }`}
                      key={item.question}
                    >
                      <button
                        type="button"
                        className="faq-ai-question"
                        onClick={() =>
                          toggleFAQ(categoryIndex, questionIndex)
                        }
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>

                        <span className="faq-ai-plus">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      <div
                        className={`faq-ai-answer ${
                          isOpen ? "faq-ai-answer-open" : ""
                        }`}
                      >
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================== */}
      <section className="faq-ai-cta">
        <div className="faq-ai-cta-glow"></div>

        <div className="faq-ai-cta-content">
          <span>HAVE A PROJECT IN MIND?</span>

          <h2>
            Still Have
            <strong> Questions?</strong>
          </h2>

          <p>
            Tell us what you want to build. Our team can help you choose
            the right AI, software, website or automation solution.
          </p>

          <Link to="/contactai" className="faq-ai-cta-btn">
            Talk to Our AI Team
            <span>→</span>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default FAQAI;