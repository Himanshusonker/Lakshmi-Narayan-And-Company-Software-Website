const MobileAppHome = require("../models/homeAIModel");

const getMobileHome = (req, res) => {
  try {
    const data = {
      company: 'Lakshmi Narayan And Company',
      badge: 'AI-POWERED DIGITAL SOLUTIONS',
      title: 'BUILD SMARTER WITH',
      highlight: 'ARTIFICIAL INTELLIGENCE',
      description:
        'AI-powered digital solutions, automation, software and smart technology for modern businesses.',

      services: [
        {
          title: 'AI Development',
          description: 'Custom AI applications for business needs.',
          icon: '✦',
        },
        {
          title: 'Web Development',
          description: 'Modern, responsive business websites.',
          icon: '⌘',
        },
        {
          title: 'Software Development',
          description: 'Scalable software for business workflows.',
          icon: '▣',
        },
        {
          title: 'Mobile App Development',
          description: 'Android and iOS mobile applications.',
          icon: '▯',
        },
        {
          title: 'AI Chatbots',
          description: 'Conversational customer experiences.',
          icon: '◎',
        },
        {
          title: 'Automation & APIs',
          description: 'Integrations that simplify repetitive work.',
          icon: '↗',
        },
      ],

      solutions: [
        {
          title: 'Business Automation',
          description: 'Streamline repetitive business processes.',
          icon: '⚙',
        },
        {
          title: 'Document AI',
          description: 'Make document workflows smarter.',
          icon: '▤',
        },
        {
          title: 'Customer Support AI',
          description: 'Help customers find answers efficiently.',
          icon: '◉',
        },
        {
          title: 'Custom AI Solutions',
          description: 'Solutions tailored to business requirements.',
          icon: '✧',
        },
      ],

      steps: [
        {
          title: '01 · Discover',
          description: 'Understand the business goals and requirements.',
        },
        {
          title: '02 · Design',
          description: 'Plan the experience and technical approach.',
        },
        {
          title: '03 · Develop',
          description: 'Build, integrate and test the solution.',
        },
        {
          title: '04 · Launch',
          description: 'Deploy and improve the product over time.',
        },
      ],

      projects: [
        {
          title: 'AI-Powered Applications',
          category: 'ARTIFICIAL INTELLIGENCE',
          description: 'Intelligent digital experiences for businesses.',
        },
        {
          title: 'Business Websites',
          category: 'WEB DEVELOPMENT',
          description: 'Responsive websites focused on usability.',
        },
        {
          title: 'Smart Business Software',
          category: 'SOFTWARE',
          description: 'Tools that simplify business operations.',
        },
      ],

      testimonials: [
        {
          name: 'Client Feedback',
          role: 'Business Client',
          message:
            'We aim to deliver practical, reliable digital solutions that address real business needs.',
        },
        {
          name: 'Project Experience',
          role: 'Digital Solutions',
          message:
            'Our process focuses on communication, thoughtful design and scalable technology.',
        },
      ],

      pricing: [
        {
          name: 'Starter',
          price: '₹9,999',
          description: 'For a professional online presence.',
          features: [
            'Up to 5 website pages',
            'Responsive design',
            'Basic SEO setup',
            'WhatsApp contact link',
          ],
        },
        {
          name: 'Business',
          price: '₹19,999',
          description: 'For growing businesses.',
          features: [
            'Up to 10 website pages',
            'Custom UI design',
            'Blog and map integration',
            'SEO and analytics setup',
          ],
          featured: true,
        },
        {
          name: 'Professional',
          price: '₹34,999',
          description: 'For advanced business requirements.',
          features: [
            'React-based frontend',
            'Node.js backend',
            'Database integration',
            'Admin and authentication features',
          ],
        },
        {
          name: 'Custom AI',
          price: 'Let’s Talk',
          description: 'For custom AI and automation projects.',
          features: [
            'Requirement-based planning',
            'Custom AI integration',
            'Workflow automation',
            'Project-specific proposal',
          ],
        },
      ],

      faqs: [
        {
          question: 'What services do you provide?',
          answer:
            'AI development, web and mobile apps, software, chatbots, automation and API integration.',
        },
        {
          question: 'Can you build custom AI solutions?',
          answer:
            'Yes. Share your requirements to discuss an appropriate solution and project scope.',
        },
        {
          question: 'How can I get a project estimate?',
          answer:
            'Contact the company with your requirements to discuss scope, timeline and pricing.',
        },
        {
          question: 'Do you develop Android and iOS apps?',
          answer:
            'Yes. Mobile app requirements can be discussed for Android and iOS.',
        },
      ],
    };

    return res.status(200).json({
      success: true,
      message: 'Mobile Home content fetched successfully.',
      data,
    });
  } catch (error) {
    console.error('Mobile Home Controller Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to load Home content.',
    });
  }
};

module.exports = {
  getMobileHome,
};