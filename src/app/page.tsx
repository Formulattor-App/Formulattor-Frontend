"use client";
import { useState, useEffect } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import { MouseEvent } from "react";
import styles from "./Style.module.css";
import { useDemo } from "../context/Context";
import Image from "next/image";
import logo from "../../public/FormulattorLOGO3.png";

interface BlankProps {
    // caso futuramente receba props, você define aqui 
}

const Blank: React.FC<BlankProps> = () => {

    const router = useRouter();
    const { setIsReg, setContextEmail } = useDemo();

    const [email, setEmail] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    const toLogin = (isReg: boolean) => {
        setIsReg(isReg);
        setContextEmail(email);
        router.push("/login");
    }

    const searchTopic = (e: MouseEvent<HTMLElement>) => {
    const browserData = navigator.userAgent;
    const browser = browserData.includes("Edg") ? "bing" : "google";

    const p = e.currentTarget.querySelector("p");
    const query = p?.textContent ?? "";
    if (!query) return;

    window.location.href = `https://www.${browser}.com/search?q=${encodeURIComponent(query)}`;
    };

    let opScale = 1;
    let opOpacity = 1;
    let display = "flex";
    let headerBg = "transparent";

    if (scrollY >= 100) {
        headerBg = "#20132a";
        const invisibleOptions = Math.min((scrollY - 100) / 390, 1);
        opScale = 1 - invisibleOptions * 0.1;
        opOpacity = 1 - invisibleOptions;
        if (scrollY >= 400) {
            display = "none";
        }
    }
    
    // Listener de scroll
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return(
        <div className={styles.body}>
            <div className={styles.homeBody}>
                    <header className={`${styles.header} ${styles.homeHeader}`} style={{ backgroundColor: headerBg }}>

                        <div className={styles.leftHomeHeaderContent}>
                            {/* <Image className={styles.leftHomeHeaderContentImg} src={logo.src} alt="Formulattor logo" draggable="false"/> */}

                            <button className={styles.leftHomeHeaderContentButton}>
                                Home
                            </button>
                            
                            <button className={styles.leftHomeHeaderContentButton}>
                                Lessons
                            </button>
                            
                            <button className={styles.leftHomeHeaderContentButton}>
                                About the Author
                            </button>

                            <button className={styles.leftHomeHeaderContentButton}>
                                Arduino Tools 
                            </button>
                        </div>

                        <div className={styles.rightHomeHeaderContent}>
                            <a className={styles.rightHomeHeaderContentA} onClick={() => toLogin(false)}>
                                Sign In
                            </a>
                            
                            <a className={styles.rightHomeHeaderContentA} onClick={() => toLogin(true)}>
                                Sign Up
                            </a>
                        </div>
                        
                    </header>
                <div className={styles.introContent}>


                    <div className={styles.mainOptions}>
                        <div className={styles.mainOptionsscreen}
                            style={{
                                display: display,
                                transform: `scale(${opScale})`,
                                opacity: opOpacity,
                            }}
                        >
                    <div className={styles.mainOptionsdescription}>
                        <p className={styles.mainOptionsdescriptionP}>
                            Welcome to <span>Formulattor</span>
                        </p>

                        <p className={styles.mainOptionsdescriptionP}>
                            Start by registering on the best exact sciences learning website.
                        </p>
                    </div> 

                    <div className={styles.mainDesign}>
                        <div className={`${styles.inputBackground} ${isFocused ? styles.inputIsfocus : ""}`}>
                            <label className={styles.emailLabel} htmlFor="emailInput" onClick={() => setIsFocused(true)}>Enter your E-Mail...</label>
                            <span className={styles.inputhomeBox}>
                                <input
                                    type="email"
                                    name="email" 
                                    className={styles.emailInput}
                                    autoComplete="off"
                                    placeholder="MyCoolEmail@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() => {
                                        if (email.trim() === "") setIsFocused(false);
                                    }}
                                />
                            </span>
                        </div>

                        <button className={styles.signinButton}
                            type="submit"
                            accessKey="Enter"
                            onClick={(e) => {
                                setEmail(e.currentTarget.value);
                                toLogin(false);
                            }}>
                            Sign up for Formulattor
                        </button>
                    </div>
                        </div>
                    </div>
                </div>

                <div className={styles.mainHomeContent}>
                    <section className={styles.supportersSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionHeaderH2}>Trusted By Leading Institutions</h2>
                            <p className={styles.sectionHeaderP}>Our partners in education excellence</p>
                        </div>

                        <div className={styles.carouselContainer}>
                            <div className={styles.carouselTrack}>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🎓</div>
                                    <p>Precoltec</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🏫</div>
                                    <p>Etec Bento Quirino</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>📚</div>
                                    <p>Centro Paula Souza</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🔬</div>
                                    <p>Unicamp</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>⚗️</div>
                                    <p>Usp</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🧬</div>
                                    <p>Ufrj</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🔭</div>
                                    <p>Venturus</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🧮</div>
                                    <p>Bosch</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🎓</div>
                                    <p>Precoltec</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🏫</div>
                                    <p>Etec Bento Quirino</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>📚</div>
                                    <p>Centro Paula Souza</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🔬</div>
                                    <p>Unicamp</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>⚗️</div>
                                    <p>Usp</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🧬</div>
                                    <p>Ufrj</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🔭</div>
                                    <p>Venturus</p>
                                </div>
                                <div className={styles.supporterCard} onClick={searchTopic} >
                                    <div className={styles.supporterLogo}>🧮</div>
                                    <p>Bosch</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className={styles.featuresSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionHeaderH2}>Why Choose Formulattor?</h2>
                            <p className={styles.sectionHeaderP}>Everything you need to master exact sciences</p>
                        </div>

                        <div className={styles.featuresGrid}>
                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>📚</div>
                                <h3 className={styles.featureCardH3}>Interactive Lessons</h3>
                                <p className={styles.featureCardP}>Comprehensive courses covering Mathematics, Physics, Chemistry and more with step-by-step explanations.</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>🧮</div>
                                <h3 className={styles.featureCardH3}>Practice Exercises</h3>
                                <p className={styles.featureCardP}>Thousands of problems with detailed solutions to strengthen your understanding.</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>📊</div>
                                <h3 className={styles.featureCardH3}>Progress Tracking</h3>
                                <p className={styles.featureCardP}>Monitor your learning journey with detailed analytics and personalized recommendations.</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>⚡</div>
                                <h3 className={styles.featureCardH3}>Arduino Integration</h3>
                                <p className={styles.featureCardP}>Connect theory with practice using our exclusive Arduino tools and projects.</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>🎯</div>
                                <h3 className={styles.featureCardH3}>Exam Preparation</h3>
                                <p className={styles.featureCardP}>Targeted content to help you ace standardized tests and entrance exams.</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>💡</div>
                                <h3 className={styles.featureCardH3}>Expert Support</h3>
                                <p className={styles.featureCardP}>Learn from experienced educators dedicated to your success.</p>
                            </div>
                        </div>
                    </section>

                    <section className={styles.statsSection}>
                        <div className={styles.statsContainer}>
                            <div className={styles.statItem}>
                                <h3 className={styles.statItemH3}>_+</h3>
                                <p className={styles.statItemP}>Active Students</p>
                            </div>
                            <div className={styles.statItem}>
                                <h3 className={styles.statItemH3}>_+</h3>
                                <p className={styles.statItemP}>Video Lessons</p>
                            </div>
                            <div className={styles.statItem}>
                                <h3 className={styles.statItemH3}>_%</h3>
                                <p className={styles.statItemP}>Success Rate</p>
                            </div>
                            <div className={styles.statItem}>
                                <h3 className={styles.statItemH3}>24/7</h3>
                                <p className={styles.statItemP}>Platform Access</p>
                            </div>
                        </div>
                    </section>

                    <section className={styles.subjectsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionHeaderH2}>Explore Our Subjects</h2>
                            <p className={styles.sectionHeaderP}>Dive deep into the exact sciences</p>
                        </div>

                        <div className={styles.subjectsGrid}>
                            <div className={`${styles.subjectCard} ${styles.mathematics}`}>
                                <div className={styles.subjectOverlay} onClick={() => toLogin(false)} >
                                    <h3 className={styles.subjectOverlayH3}>Mathematics</h3>
                                    <p className={styles.subjectOverlayP}>Algebra • Calculus • Geometry • Statistics</p>
                                    <button className={styles.exploreBtn} onClick={() => toLogin(false)} >Explore Now</button>
                                </div>
                            </div>

                            <div className={`${styles.subjectCard} ${styles.physics}`}>
                                <div className={styles.subjectOverlay} onClick={() => toLogin(false)} >
                                    <h3 className={styles.subjectOverlayH3}>Physics</h3>
                                    <p className={styles.subjectOverlayP}>Mechanics • Thermodynamics • Electromagnetism</p>
                                    <button className={styles.exploreBtn} onClick={() => toLogin(false)} >Explore Now</button>
                                </div>
                            </div>

                            <div className={`${styles.subjectCard} ${styles.chemistry}`}>
                                <div className={styles.subjectOverlay} onClick={() => toLogin(false)} >
                                    <h3 className={styles.subjectOverlayH3}>Chemistry</h3>
                                    <p className={styles.subjectOverlayP}>Organic • Inorganic • Physical Chemistry</p>
                                    <button className={styles.exploreBtn} onClick={() => toLogin(false)} >Explore Now</button>
                                </div>
                            </div>

                            <div className={`${styles.subjectCard} ${styles.programming}`}>
                                <div className={styles.subjectOverlay} onClick={() => toLogin(false)} >
                                    <h3 className={styles.subjectOverlayH3}>Learn All</h3>
                                    <p className={styles.subjectOverlayP}>Mathematics • Physics • Chemistry </p>
                                    <button className={styles.exploreBtn} onClick={() => toLogin(false)} >Explore Now</button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className={styles.testimonialsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionHeaderH2}>What Our Students Say</h2>
                            <p className={styles.sectionHeaderP}>Real stories from real learners</p>
                        </div>

                        <div className={styles.testimonialsGrid}>
                            <div className={styles.testimonialCard}>
                                <div className={styles.testimonialContent}>
                                    <p className={styles.testimonialContentP}>"Formulattor transformed my understanding of matrices. The interactive lessons made complex concepts crystal clear!"</p>
                                </div>
                                <div className={styles.testimonialAuthor}>
                                    <div className={styles.authorAvatar}>MB</div>
                                    <div className={styles.authorInfo}>
                                        <h4 className={styles.authorInfoH4}>Matheus Bufon</h4>
                                        <span className={styles.authorInfoSpan}>High School Junior</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.testimonialCard}>
                                <div className={styles.testimonialContent}>
                                    <p className={styles.testimonialContentP}>"The Arduino integration is brilliant! I can now apply physics principles to real-world projects."</p>
                                </div>
                                <div className={styles.testimonialAuthor}>
                                    <div className={styles.authorAvatar}>BV</div>
                                    <div className={styles.authorInfo}>
                                        <h4 className={styles.authorInfoH4}>Breno Valentim</h4>
                                        <span className={styles.authorInfoSpan}>High School Junior</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.testimonialCard}>
                                <div className={styles.testimonialContent}>
                                    <p className={styles.testimonialContentP}>"Passed my entrance exam with flying colors thanks to the comprehensive practice materials and expert guidance."</p>
                                </div>
                                <div className={styles.testimonialAuthor}>
                                    <div className={styles.authorAvatar}>DA</div>
                                    <div className={styles.authorInfo}>
                                        <h4 className={styles.authorInfoH4}>Diogo André</h4>
                                        <span className={styles.authorInfoSpan}>High School Junior</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className={styles.ctaSection}>
                        <div className={styles.ctaContent}>
                            <h2 className={styles.ctaContentH2}>Ready to Start Your Learning Journey?</h2>
                            <p className={styles.ctaContentP}>Join thousands of students mastering exact sciences with Formulattor</p>
                            <button className={styles.ctaButton}>Get Started Free</button>
                        </div>
                    </section>

                    <footer className={styles.mainFooter}>
                        <div className={styles.footerContent}>
                            <div className={styles.footerColumn}>
                                <h4 className={styles.footerColumnH4}>Formulattor</h4>
                                <p className={styles.footerColumnP}>Empowering students to excel in exact sciences through innovative online education.</p>
                            </div>

                            <div className={styles.footerColumn}>
                                <h4 className={styles.footerColumnH4}>Quick Links</h4>
                                <ul className={styles.footerColumnUl}>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Home</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Lessons</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">About</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Contact</a></li>
                                </ul>
                            </div>

                            <div className={styles.footerColumn}>
                                <h4 className={styles.footerColumnH4}>Resources</h4>
                                <ul className={styles.footerColumnUl}>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Documentation</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Arduino Tools</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Practice Tests</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Blog</a></li>
                                </ul>
                            </div>

                            <div className={styles.footerColumn}>
                                <h4 className={styles.footerColumnH4}>Connect</h4>
                                <ul className={styles.footerColumnUl}>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Facebook</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">Instagram</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">YouTube</a></li>
                                    <li className={styles.footerColumnUlLi}><a className={styles.footerColumnUlLiA} href="#">LinkedIn</a></li>
                                </ul>
                            </div>
                        </div>

                        <div className={styles.footerBottom}>
                            <p className={styles.footerBottomP}>&copy; 2025 Formulattor. All rights reserved.</p>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    );
}

export default Blank;