import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicyAI = () => {
  return (
    <div className="legal-page">

      <section className="legal-hero">
        <div className="legal-container">
          <span className="legal-tag">YOUR PRIVACY MATTERS</span>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy and trust are important to us.
            Learn how Lakshmi Narayan AI collects, uses
            and protects your information.
          </p>
        </div>
      </section>

      <section className="legal-content">
        <div className="legal-container">

          <p className="legal-updated">
            <strong>Last Updated:</strong> November 27, 2026
          </p>

          <h2>1. Introduction</h2>
          <p>
            Welcome to Lakshmi Narayan AI, a product of
            Lakshmi Narayan and Company. We respect your
            privacy and are committed to protecting your
            personal information when you use our website,
            AI services and mobile application.
          </p>

          <p>
            This Privacy Policy explains how we collect,
            use, store and protect your information.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect the following information:</p>
          <ul>
            <li>Name and email address, if provided.</li>
            <li>Phone number and contact information, if provided.</li>
            <li>Messages and questions submitted to our AI assistant.</li>
            <li>Information submitted through contact forms.</li>
            <li>Device, browser and technical information.</li>
            <li>Basic usage information to improve our services.</li>
          </ul>

          <h2>3. AI Chat and User Content</h2>
          <p>
            Lakshmi Narayan AI allows users to interact
            with artificial intelligence through text-based
            conversations.
          </p>
          <p>
            Messages and prompts submitted by users may be
            processed to generate AI responses, maintain
            service functionality, troubleshoot issues and
            improve the user experience.
          </p>
          <p>
            Please do not submit passwords, banking details,
            payment card information or other highly sensitive
            personal information in AI conversations.
          </p>

          <h2>4. How We Use Your Information</h2>
          <p>We may use collected information to:</p>
          <ul>
            <li>Provide AI-powered services and responses.</li>
            <li>Operate and maintain our website and mobile app.</li>
            <li>Respond to customer questions and support requests.</li>
            <li>Improve performance and user experience.</li>
            <li>Detect fraud, misuse and security issues.</li>
            <li>Comply with applicable legal requirements.</li>
          </ul>

          <h2>5. Data Sharing and Third-Party Services</h2>
          <p>
            We do not sell users' personal information.
            Information may be shared with trusted service
            providers when necessary to operate our services.
          </p>
          <p>
            These may include AI processing providers,
            hosting providers, infrastructure providers and
            security services.
          </p>
          <p>
            Such providers may process information according
            to their applicable privacy policies and service
            agreements.
          </p>

          <h2>6. Cookies and Tracking Technologies</h2>
          <p>
            Our website may use cookies and similar
            technologies to improve website functionality,
            understand usage patterns and maintain user
            preferences.
          </p>
          <p>
            You can manage cookies through your browser
            settings. Disabling certain cookies may affect
            some website features.
          </p>

          <h2>7. Data Storage and Security</h2>
          <p>
            We use reasonable technical and organizational
            security measures to protect user information
            against unauthorized access, alteration,
            disclosure or destruction.
          </p>
          <p>
            However, no internet transmission or electronic
            storage method can be guaranteed to be completely
            secure.
          </p>

          <h2>8. Data Retention</h2>
          <p>
            We retain personal information only for as long
            as necessary to provide our services, fulfill
            business purposes, resolve disputes and comply
            with applicable legal obligations.
          </p>

          <h2>9. Children's Privacy</h2>
          <p>
            Our services are not intentionally designed to
            collect personal information from children
            without appropriate parental or guardian consent
            where required by law.
          </p>

          <h2>10. Your Privacy Rights</h2>
          <p>
            Depending on applicable laws, you may request:
          </p>
          <ul>
            <li>Access to your personal information.</li>
            <li>Correction of inaccurate information.</li>
            <li>Deletion of your personal information.</li>
            <li>Withdrawal of consent where applicable.</li>
            <li>Information about how your data is processed.</li>
          </ul>
          <p>
            To make a privacy-related request, contact us
            using the details provided below.
          </p>

          <h2>11. Third-Party Links</h2>
          <p>
            Our website or application may contain links to
            third-party websites or services. We are not
            responsible for their privacy practices.
            Please review their respective privacy policies.
          </p>

          <h2>12. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to
            time. Any changes will be published on this page
            with an updated revision date.
          </p>

          <h2>13. Contact Us</h2>
          <p>
            If you have questions, concerns or requests
            regarding this Privacy Policy, please contact us:
          </p>

          <div className="legal-contact">
            <h3>Lakshmi Narayan and Company</h3>
            <p><strong>Product:</strong> Lakshmi Narayan AI</p>
            <p><strong>Address:</strong> Coolie Bazar, Kanpur Nagar, Uttar Pradesh, India</p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:infolakshminarayanandco@gmail.com">
                infolakshminarayanandco@gmail.com
              </a>
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a href="https://lakshminarayanandco.com/homeai">
                lakshminarayanandco.com/homeai
              </a>
            </p>
          </div>

          <p className="legal-thankyou">
            Thank you for trusting Lakshmi Narayan AI.
          </p>

          <Link to="/homeai" className="legal-back-btn">
            Back to Home
          </Link>

        </div>
      </section>

    </div>
  );
};

export default PrivacyPolicyAI;
