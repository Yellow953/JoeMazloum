import React from "react";
import { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

function DiamondCard({ skills, activeIndex }) {
  const cardCtrl = useAnimation();
  const imgCtrl  = useAnimation();
  const [displayed, setDisplayed] = useState(activeIndex);
  const restAngle = useRef(20);

  useEffect(() => {
    if (activeIndex === displayed) return;

    const peak = restAngle.current + 28;
    const to   = restAngle.current + 55;

    // Spin card forward, counter-spin image — both in sync
    cardCtrl.start({ rotate: peak, scale: 0.9, transition: { duration: 0.16, ease: "easeIn" } });
    imgCtrl.start({  rotate: -peak,             transition: { duration: 0.16, ease: "easeIn" } });

    setTimeout(() => {
      restAngle.current = to;
      setDisplayed(activeIndex);
      cardCtrl.start({ rotate: to, scale: 1, transition: { duration: 0.2, ease: "easeOut" } });
      imgCtrl.start({  rotate: -to,            transition: { duration: 0.2, ease: "easeOut" } });
    }, 160);
  }, [activeIndex]);

  return (
    <motion.div
      animate={cardCtrl}
      initial={{ rotate: 20, scale: 1 }}
      style={{
        width: 280,
        height: 280,
        background: "#ffffff",
        borderRadius: "52px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "0 20px 60px rgba(0,0,0,0.13), 0 4px 16px rgba(0,0,0,0.08)",
      }}>
      <motion.div
        animate={imgCtrl}
        initial={{ rotate: -20 }}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={skills[displayed].image}
          alt={skills[displayed].name}
          draggable={false}
          style={{ width: 150, height: 150, objectFit: "contain" }}
        />
      </motion.div>
    </motion.div>
  );
}

function SkillsSticky() {
  const skills = [
    {
      name: "PHP & Laravel",
      description:
        "Expert in architecting and developing scalable SaaS platforms, backend systems, and full-stack web applications using Laravel. Built and shipped SaaS products from the ground up, and developed numerous inventory management, accounting systems, and POS (Point of Sale) solutions tailored to business needs. Delivered multi-currency and multi-language CRMs and ERPs, optimized for high-traffic environments with API integrations. Designed modular architectures to support rapid feature expansion, improving maintainability and scalability. Implemented secure authentication, role-based access, and third-party service integrations, ensuring enterprise-grade performance and reliability.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/laravel/laravel.png",
    },
    {
      name: "JavaScript & React",
      description:
        "Proficient in building dynamic Single Page Applications (SPAs) and interactive, user-friendly interfaces using React. Experienced in implementing offline synchronization, responsive design, and state management. Skilled in modern frontend workflows, smooth animations and transitions with Framer Motion, enhancing overall user experience. Focused on delivering optimized, modern and scalable UI solutions that enhance user engagement.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/react/react.png",
    },
    {
      name: "Ruby on Rails",
      description:
        "Designed and implemented robust backend features with Ruby on Rails, enabling scalable and maintainable applications. Improved user engagement by optimizing APIs, database queries, and background jobs. Collaborated across multiple teams to ensure seamless integration and on-time project delivery, while maintaining high code quality through testing, version control, and CI/CD workflows.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/rails/rails.png",
    },
    {
      name: "Python",
      description:
        "Developed advanced automation bots using Python and Selenium, reducing manual testing time by 70% and improving bug detection accuracy. Built robust web backends with Django, including RESTful APIs and admin dashboards. Created scrapers for booking and flights websites, extracting and processing large datasets efficiently. Developed crypto trading bots leveraging machine learning and data analysis to identify patterns and automate trading decisions. Also built interactive applications with Pygame and general-purpose automation scripts. Delivered clean, modular, and scalable code.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/python/python.png",
    },
    {
      name: "Database (SQL & NoSQL)",
      description:
        "Skilled in designing and managing both relational (SQL) and non-relational (NoSQL) databases. On the SQL side, works with MySQL, PostgreSQL, and SQLite: normalized schema design, indexing, complex joins and aggregate queries, transactions for data integrity in accounting and POS systems, and query optimization for high-traffic apps. Experienced in Laravel migrations, seeders, factories, and data import/export. On the NoSQL side, builds with Firebase Firestore: document and collection modelling, denormalization for fast reads, real-time listeners, and security rules for web and mobile apps. Chooses the right model for each project, with a focus on performance, scalability, and maintainable data design.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/mysql/mysql.png",
    },
    {
      name: "Flutter",
      description:
        "Built cross-platform mobile applications with Flutter, delivering smooth, native-like user experiences. Applied MVC architecture for maintainable code structure and GetX for state management, routing, and dependency injection. Integrated apps with backend systems for real-time updates and Firebase services. Integrated AI chatbots into mobile apps to enhance user interaction and deliver intelligent, context-aware experiences. Ensuring responsive, scalable, and efficient mobile solutions.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/flutter/flutter.png",
    },
    {
      name: "Shopify",
      description:
        "Customized Shopify stores and themes, optimized product pages, and integrated upselling strategies. Improved performance and conversions with tailored e-commerce solutions.",
      image:
        "https://cdn.freebiesupply.com/logos/large/2x/shopify-logo-png-transparent.png",
    },
    {
      name: "Server Deployments (Git, AWS, Google Cloud, Oracle Cloud, Firebase, Linux, Cloudflare)",
      description:
        "Proficient in deploying and managing applications across AWS, Google Cloud, and Oracle Cloud infrastructure as well as traditional shared hosting providers. Skilled with AWS EC2, S3, Route53, VPS, Load Balancers, and Auto Scaling groups, ensuring high availability, security, and cost optimization. Provisioned and maintained compute instances, networking, and firewall rules on Google Cloud Platform and Oracle Cloud Infrastructure (OCI). Used Firebase as a managed backend for authentication, Firestore, and real-time data in web and mobile apps. Configured and maintained Linux servers using Git, Apache, and Nginx, with automated CI/CD pipelines. Leveraged Cloudflare for DNS management, CDN, DDoS protection, and performance optimization. Experienced with Server-Side Rendering (SSR) setups to improve SEO and initial load performance. Also experienced in shared hosting environments on platforms like InMotion Hosting, Bluehost, Hostinger, and GoDaddy.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/linux/linux.png",
    },
    {
      name: "AI & Automation (Claude, ChatGPT, Gemini, Claude Code, Antigravity, n8n)",
      description:
        "Integrated AI capabilities into web and mobile applications using Claude (Anthropic) and other LLM APIs, enabling intelligent features such as natural language processing, content generation, and smart assistants. Wired OpenAI (ChatGPT) and Google Gemini models directly into application code to analyze data on request, turning raw records into summaries and insights, and to power chatbots that understand and reply to user messages. Leveraged agentic coding tools such as Claude Code and Google Antigravity for AI-assisted development workflows, from planning and refactoring to debugging and shipping features. Built automation pipelines with n8n, connecting APIs, databases, and services to streamline business processes and reduce manual overhead. Experienced in prompt engineering, tool use, and building production-ready AI-powered features.",
      image:
        "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/anthropic.svg",
    },
    {
      name: "Game Development (Unity & Blender)",
      description:
        "Making games in Unity and modelling the art for them in Blender: props, characters, units, and maps. Placed 3rd in a 30-hour game jam at USEK, building a playable game from scratch against the clock. Also worked on Yellow Front, a Command & Conquer: Generals-style real-time strategy game that runs in the browser, with a Blender-to-glTF pipeline for its units and buildings.",
      image:
        "https://raw.githubusercontent.com/github/explore/main/topics/unity/unity.png",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newIndex = Number(entry.target.dataset.index);
            if (newIndex !== activeIndex) {
              setActiveIndex(newIndex);
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      refs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [activeIndex]);

  return (
    <div id="skills">
      <div className="d-flex justify-content-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            textAlign: "center",
            fontSize: "3rem",
            fontWeight: "900",
            letterSpacing: "0.05em",
            position: "relative",
            display: "inline-block",
            margin: "2rem auto",
          }}>
          SKILLS
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              position: "absolute",
              bottom: -8,
              left: 0,
              height: "4px",
              backgroundColor: "#111",
              borderRadius: "2px",
            }}
          />
        </motion.h2>
      </div>
      <div className="skills-container">
        <div className="skills-list">
          {skills.map((skill, index) => (
            <section
              key={skill.name}
              ref={(el) => (refs.current[index] = el)}
              data-index={index}
              className="skill-item"
              style={index === 0 && !isMobile ? { marginTop: "25vh" } : {}}>
              {!isMobile && (
                <div>
                  <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ amount: 0.5 }}
                    style={{
                      marginBottom: "1rem",
                      fontSize: "2rem",
                      fontWeight: "700",
                    }}>
                    {skill.name}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                    viewport={{ amount: 0.5 }}
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: "1.6",
                      color: "#555",
                    }}>
                    {skill.description}
                  </motion.p>
                </div>
              )}

              {isMobile && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ amount: 0.4 }}
                  style={{
                    margin: "1.5rem auto",
                    padding: "1.5rem",
                    borderRadius: "12px",
                    background: "linear-gradient(145deg, #ffffff, #f5f5f5)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                    maxWidth: "90%",
                    textAlign: "center",
                  }}>
                  <img
                    src={skill.image}
                    alt={skill.name}
                    draggable={false}
                    style={{
                      margin: "0 auto 1rem",
                      width: "80px",
                      height: "80px",
                      objectFit: "contain",
                      filter: "none",
                    }}
                  />
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                    {skill.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "1rem",
                      lineHeight: "1.5",
                      color: "#555",
                    }}>
                    {skill.description}
                  </p>
                </motion.div>
              )}
            </section>
          ))}
        </div>

        {!isMobile && (
          <div className="skills-image">
            <DiamondCard skills={skills} activeIndex={activeIndex} />
          </div>
        )}
      </div>
    </div>
  );
}

export default SkillsSticky;
