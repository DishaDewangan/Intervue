import React, { useEffect, useState } from 'react'
import { motion } from "motion/react"
import { useLocation, useNavigate } from 'react-router-dom'
import { GiArtificialHive } from "react-icons/gi"
import { FaArrowRight } from "react-icons/fa6"
import { FiBarChart2, FiFileText, FiMap, FiMic, FiCheck } from "react-icons/fi"
import LoginModel from '../components/LoginModel'
import ThemeToggle from '../components/ThemeToggle'

function Home({ user, setUser }) {
    const [showLogin, setShowLogin] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        if (location.state?.from) {
            setShowLogin(true)
        }
    }, [location.state])

    const agents = [
        { icon: <FiFileText />, title: "Resume Agent", desc: "Build ATS-ready resumes that show your strongest story.", path: "/resume" },
        { icon: <FiMic />, title: "Interview Agent", desc: "Practice realistic technical and HR interviews.", path: "/interview" },
        { icon: <FiBarChart2 />, title: "Feedback Agent", desc: "Turn every answer into clear, actionable feedback.", path: "/scorer" },
        { icon: <FiMap />, title: "Roadmap Agent", desc: "Get a focused plan built around your next role.", path: "/roadmap" },
    ]

    return (
        <div className="landing-page" id="top">
            <motion.nav
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="landing-nav"
            >
                <div className="landing-nav-inner">
                    <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <span className="brand-mark"><GiArtificialHive /></span>
                        <span>Intervue</span>
                    </button>
                    <div className="landing-nav-actions">
                        <ThemeToggle />
                        <button
                            className="nav-login"
                            onClick={() => user ? navigate("/dashboard") : setShowLogin(true)}
                        >
                            {user ? "Workspace" : "Log in"} <FaArrowRight />
                        </button>
                    </div>
                </div>
            </motion.nav>

            <main>
                <section className="landing-hero">
                    <div className="hero-grid">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="hero-copy"
                        >
                            <div className="eyebrow"><span /> AI interview workspace</div>
                            <h1>
                                From preparation<br />
                                to <em>offer</em>
                            </h1>
                            <p>
                                One intelligent workspace for resume building, interview practice,
                                honest feedback, and your next career move.
                            </p>
                            <div className="hero-actions">
                                <motion.button
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="primary-cta"
                                    onClick={() => user ? navigate("/interview") : setShowLogin(true)}
                                >
                                    Start practicing <FaArrowRight />
                                </motion.button>
                                <a href="#agents" className="secondary-cta">Explore agents</a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.12 }}
                            className="hero-console"
                        >
                            <div className="console-glow" />
                            <div className="console-top">
                                <div className="console-brand"><GiArtificialHive /> Intervue</div>
                                <div className="console-status"><span /> Live session</div>
                            </div>
                            <div className="console-content">
                                <div className="console-label">Technical interview</div>
                                <h2>Tell me about a<br />challenging project.</h2>
                                <div className="answer-preview">
                                    <span className="answer-wave"><i /><i /><i /><i /><i /></span>
                                    <span>Generating AI feedback...</span>
                                </div>
                            </div>
                            <div className="console-footer">
                                <div><span className="mini-score">86</span><small>Confidence</small></div>
                                <div><span className="mini-score">12:40</span><small>Response time</small></div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="proof-strip">
                    <div><strong>4</strong><span>AI specialists</span></div>
                    <div><strong>1</strong><span>Career workspace</span></div>
                    <div><strong>24/7</strong><span>Interview practice</span></div>
                </section>

                <section id="agents" className="agents-section">
                    <div className="section-heading">
                        <div className="eyebrow"><span /> Your interview team</div>
                        <h2>Everything you need to<br /><em>stand out.</em></h2>
                    </div>
                    <div className="agent-grid">
                        {agents.map((agent, index) => (
                            <motion.button
                                type="button"
                                key={agent.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="theme-card agent-card"
                                aria-label={`Open ${agent.title}`}
                                onClick={() => navigate(agent.path)}
                            >
                                <div className="agent-icon">{agent.icon}</div>
                                <span className="agent-number">0{index + 1}</span>
                                <h3>{agent.title}</h3>
                                <p>{agent.desc}</p>
                                <div className="agent-check"><FiCheck /> Ready to use</div>
                            </motion.button>
                        ))}
                    </div>
                </section>

                <section className="landing-cta">
                    <div>
                        <span className="eyebrow"><span /> Built for your next move</span>
                        <h2>Practice with purpose.<br />Walk in prepared.</h2>
                    </div>
                    <button className="primary-cta" onClick={() => user ? navigate("/dashboard") : setShowLogin(true)}>
                        {user ? "Go to workspace" : "Create your account"} <FaArrowRight />
                    </button>
                </section>
            </main>

            <footer className="landing-footer">
                <div className="landing-footer-main">
                    <div className="landing-footer-brand">
                        <div className="brand">
                            <span className="brand-mark"><GiArtificialHive /></span>
                            <span>Intervue</span>
                        </div>
                        <p>Prepare with purpose. Practice with confidence. Make your next career move count.</p>
                    </div>

                    <div className="landing-footer-column">
                        <h3>Explore</h3>
                        <a href="#agents">AI agents</a>
                        <a href="#top">Back to top</a>
                    </div>

                    <div className="landing-footer-column">
                        <h3>Your workspace</h3>
                        <button onClick={() => user ? navigate("/resume") : setShowLogin(true)}>Resume builder</button>
                        <button onClick={() => user ? navigate("/interview") : setShowLogin(true)}>AI interviews</button>
                        <button onClick={() => user ? navigate("/roadmap") : setShowLogin(true)}>Career roadmap</button>
                    </div>

                    <div className="landing-footer-cta">
                        <h3>Ready for your next interview?</h3>
                        <p>Build your confidence, one practice session at a time.</p>
                        <button className="footer-cta-button" onClick={() => user ? navigate("/interview") : setShowLogin(true)}>
                            {user ? "Start practicing" : "Get started"} <FaArrowRight />
                        </button>
                    </div>
                </div>

                <div className="landing-footer-bottom">
                    <span>© {new Date().getFullYear()} Fresher.AI. All rights reserved.</span>
                    <span>Built for your next move.</span>
                </div>
            </footer>

            {showLogin && <LoginModel onClose={() => setShowLogin(false)} setUser={setUser} />}
        </div>
    )
}

export default Home
