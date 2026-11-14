import React from "react";
import { Link } from "react-router-dom";
import SEO from "../componentAI/SEOAI";

const blogPosts = [
    {
        title: "How AI Helps Business",
        slug: "how-ai-helps-business",
        category: "AI for Business",
        date: "September 28, 2026",
        readTime: "5 min read",
        description:
            "Discover how artificial intelligence can improve business productivity, customer experience, automation and decision-making.",
        icon: "🤖",
    },
    {
        title: "AI Chatbot Guide",
        slug: "ai-chatbot-guide",
        category: "AI Chatbots",
        date: "September 28, 2026",
        readTime: "6 min read",
        description:
            "Learn how AI chatbots work, how businesses use them and how you can integrate intelligent chat support into your website.",
        icon: "💬",
    },
    {
        title: "AI Automation for Business",
        slug: "ai-automation-for-business",
        category: "AI Automation",
        date: "September 28, 2026",
        readTime: "7 min read",
        description:
            "Explore how AI automation can reduce repetitive work, improve workflows and help businesses save time.",
        icon: "⚙️",
    },
    {
        title: "AI in Web Development",
        slug: "ai-in-web-development",
        category: "AI Development",
        date: "September 28, 2026",
        readTime: "5 min read",
        description:
            "Understand how artificial intelligence is changing modern web development, personalization and digital experiences.",
        icon: "🌐",
    },
    {
        title: "AI Customer Support",
        slug: "ai-customer-support",
        category: "Customer Support AI",
        date: "September 28, 2026",
        readTime: "6 min read",
        description:
            "Learn how AI-powered customer support systems can provide faster responses and 24/7 assistance.",
        icon: "🎧",
    },
    {
        title: "How Businesses Can Start Using AI",
        slug: "how-businesses-can-start-using-ai",
        category: "AI Strategy",
        date: "September 28, 2026",
        readTime: "8 min read",
        description:
            "A practical introduction to identifying AI opportunities and selecting the right AI solution for your business.",
        icon: "🚀",
    },
];

const BlogAI = () => {
    const seoData = {
        title: "AI Blog | Artificial Intelligence & Business Insights",
        description:
            "Read AI insights, business automation guides, chatbot resources, software development tips and practical artificial intelligence articles.",
        keywords:
            "AI blog, artificial intelligence, AI automation, AI chatbot, AI development, business AI, AI software",
    };

    return (
        <>
            <SEO {...seoData} />

            <main className="blog-ai-page">

                {/* =====================================================
                    HERO
                ====================================================== */}

                {/* <section className="blog-ai-hero">
                    <div className="blog-ai-hero-overlay"></div>

                    <div className="blog-ai-container blog-ai-hero-content">

                        <span className="blog-ai-badge">
                            🤖 AI INSIGHTS & RESOURCES
                        </span>

                        <h1>
                            Explore Our
                            <span> AI Blog</span>
                        </h1>

                        <p>
                            Discover practical AI insights, automation strategies,
                            chatbot guides, software development ideas and business
                            technology trends.
                        </p>

                        <div className="blog-ai-hero-buttons">

                            <a
                                href="#blog-posts"
                                className="blog-ai-main-button"
                            >
                                Explore Articles
                            </a>

                            <Link
                                to="/contactai"
                                className="blog-ai-outline-button"
                            >
                                Talk to Our AI Team
                            </Link>

                        </div>

                    </div>
                </section> */}


                <section className="blog-ai-hero">

                    <div className="blog-ai-hero-overlay"></div>

                    <div className="blog-ai-hero-content">

                        <div className="blog-ai-badge">
                            🤖 AI INSIGHTS & RESOURCES
                        </div>

                        <h1>
                            Explore Our <span>AI Blog</span>
                        </h1>

                        <p>
                            Discover practical AI insights, automation strategies,
                            chatbot guides, software development ideas and business
                            technology trends.
                        </p>

                        <div className="blog-ai-hero-buttons">
                            <Link to="/blog-posts">
                                Explore Articles →
                            </Link>

                            <Link to="/contactai">
                                Talk to Our AI Team
                            </Link>
                        </div>

                    </div>

                </section>


                {/* =====================================================
                    CATEGORY NAVIGATION
                ====================================================== */}

                <section className="blog-ai-category-section">

                    <div className="blog-ai-container">

                        <div className="blog-ai-category-grid">

                            <a href="#blog-posts">
                                🤖
                                <span>Artificial Intelligence</span>
                            </a>

                            <a href="#blog-posts">
                                ⚙️
                                <span>AI Automation</span>
                            </a>

                            <a href="#blog-posts">
                                💬
                                <span>AI Chatbots</span>
                            </a>

                            <a href="#blog-posts">
                                💻
                                <span>AI Development</span>
                            </a>

                            <a href="#blog-posts">
                                📊
                                <span>Business AI</span>
                            </a>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    BLOG POSTS
                ====================================================== */}

                <section
                    id="blog-posts"
                    className="blog-ai-posts-section"
                >

                    <div className="blog-ai-container">

                        <div className="blog-ai-section-heading">

                            <span>OUR LATEST ARTICLES</span>

                            <h2>
                                Learn. Explore.
                                <strong> Build With AI.</strong>
                            </h2>

                            <p>
                                Practical articles and insights to help businesses
                                understand artificial intelligence and use it
                                effectively.
                            </p>

                        </div>


                        <div className="blog-ai-grid">

                            {blogPosts.map((post) => (

                                <article
                                    className="blog-ai-card"
                                    key={post.slug}
                                >

                                    <div className="blog-ai-card-image">

                                        <span className="blog-ai-card-icon">
                                            {post.icon}
                                        </span>

                                        <span className="blog-ai-image-label">
                                            AI
                                        </span>

                                    </div>


                                    <div className="blog-ai-card-content">

                                        <div className="blog-ai-card-meta">

                                            <span>
                                                {post.category}
                                            </span>

                                            <span>
                                                {post.readTime}
                                            </span>

                                        </div>


                                        <h3>
                                            {post.title}
                                        </h3>


                                        <p>
                                            {post.description}
                                        </p>


                                        <div className="blog-ai-card-footer">

                                            <small>
                                                {post.date}
                                            </small>

                                            <Link
                                                to={`/blogai/${post.slug}`}
                                                className="blog-ai-read-more"
                                            >
                                                Read Article →
                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    FEATURED AI SECTION
                ====================================================== */}

                <section className="blog-ai-featured-section">

                    <div className="blog-ai-container">

                        <div className="blog-ai-featured">

                            <div className="blog-ai-featured-content">

                                <span className="blog-ai-badge">
                                    FEATURED TOPIC
                                </span>

                                <h2>
                                    How Artificial Intelligence
                                    <span> Can Transform Business</span>
                                </h2>

                                <p>
                                    From customer support and automation to
                                    intelligent software and data analysis,
                                    AI can help businesses build smarter
                                    digital workflows.
                                </p>

                                <Link
                                    to="/blogai/how-ai-helps-business"
                                    className="blog-ai-main-button"
                                >
                                    Read Featured Article →
                                </Link>

                            </div>


                            <div className="blog-ai-featured-visual">

                                <div className="blog-ai-ai-orb">
                                    AI
                                </div>

                                <div className="blog-ai-floating-card card-one">
                                    🤖 AI
                                </div>

                                <div className="blog-ai-floating-card card-two">
                                    ⚡ Automation
                                </div>

                                <div className="blog-ai-floating-card card-three">
                                    📊 Analytics
                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    NEWSLETTER / CTA
                ====================================================== */}

                <section className="blog-ai-cta">

                    <div className="blog-ai-container">

                        <div className="blog-ai-cta-content">

                            <span className="blog-ai-badge">
                                BUILD SMARTER
                            </span>

                            <h2>
                                Have an AI Idea
                                <span> for Your Business?</span>
                            </h2>

                            <p>
                                Let's discuss your idea and explore how AI,
                                automation and intelligent software can help
                                your business.
                            </p>

                            <div className="blog-ai-cta-buttons">

                                <Link
                                    to="/contactai"
                                    className="blog-ai-main-button"
                                >
                                    Start Your AI Project
                                </Link>

                                <Link
                                    to="/servicesai"
                                    className="blog-ai-outline-button"
                                >
                                    Explore AI Services
                                </Link>

                            </div>

                        </div>

                    </div>

                </section>

            </main>
        </>
    );
};

export default BlogAI;
