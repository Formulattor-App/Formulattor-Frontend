"use client"
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import axios from 'axios';

import FixList from "../../../components/FixList";
import Error from "../../../components/InternalReport";

import styles from "./Style.module.css";

import friends from "../../../../public/Icons/friends-svgrepo-com.svg";
import msgsquare from "../../../../public/Icons/message-square-lines-alt-svgrepo-com.svg";
import settings from "../../../../public/Icons/settings-svgrepo-com.svg";
import ranking from "../../../../public/Icons/ranking-svgrepo-com.svg";
import coins from "../../../../public/Icons/coins-chinese-svgrepo-com.svg";
import studying from "../../../../public/Icons/studying-exam-svgrepo-com.svg";
import pensquare from "../../../../public/Icons/pen-square-svgrepo-com.svg";
import classscene from "../../../../public/Icons/class-scene-svgrepo-com.svg";
import book from "../../../../public/Icons/book-svgrepo-com.svg";
import fire from "../../../../public/Icons/fire-svgrepo-com.svg";
import puzzle from "../../../../public/Icons/puzzle-piece-svgrepo-com.svg";
import trophy from "../../../../public/Icons/trophy-svgrepo-com.svg";
import circuit from "../../../../public/Icons/circuit-board-svgrepo-com.svg";

import Picture from "../../../components/ProfilePicture";

export default function Home(){

    const router = useRouter();
    
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [errorCaught, setErrorCaught] = useState({
        caught: false,
        code: 200,
        message: "OK"
    });

    const [leaderboard, setLeaderboard] = useState([]);
    
    useEffect(() => {
        setToken(localStorage.getItem("token"));
        // console.log(localStorage.getItem("email"));
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            // console.log(response.data);
            setUser(response.data);
        });
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try{
                axios.get("http://localhost:5000/users", {withCredentials: true, headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json'
                }}).then(response => {
                    // console.log(response.data);
                    setLeaderboard(response.data);
                }
                );
            }
            catch{
                console.log("Erro ao buscar usuários");
            }
        }
        fetchData();
    }, []);

    return (
        <div className={styles.mainMenu}>
            <div className={styles.mainContent}>
                <div className={styles.contentFooterDiv}>
                    <div className={styles.subHeader}>
                        <div className={styles.userMainInfos}>
                            <Picture user={user} size={75}/>
                            {/* <Image src="data.src:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect fill='%635eea' width='60' height='60'/%3E%3C/svg%3E" alt="Profile Photo" className={styles.userMainInfosImg}/> */}
                            <ul className={styles.userMainInfosUl}>
                                <li className={styles.userMainInfosLi}>{user?.nome}</li>
                                {/* onClick="getMatriculas()" */}
                                <button className={styles.getMatriculas} onClick={() => {router.push(`/matriculas`)}} >Minhas matrículas</button>
                            </ul>
                        </div>

                        <div className={styles.miniOptions}>
                            <button className={styles.miniOptionsButton} title="Amigos" onClick={() => router.push("/amizades")}>
                                <Image src={friends.src} width={24} height={24} alt="Friends Icon" className={styles.miniOptionsImg}/>
                            </button>
                            <button className={styles.miniOptionsButton} title="Mensagens">
                                <Image src={msgsquare.src} width={24} height={24} alt="Messages Icon" className={styles.miniOptionsImg}/>
                            </button>
                            <button className={styles.miniOptionsButton} title="Configurações" onClick={() => router.push("/aspectos")}>
                                <Image src={settings.src} width={24} height={24} alt="Settings Icon" className={styles.miniOptionsImg}/>
                            </button>
                        </div>
                    </div>

                    <div className={styles.secHolder}>
                        <section className={styles.mainSecs}>
                            <div className={styles["score-header"]}>
                                <div className={styles["rank-info"]}>
                                    <Image src={ranking.src} width={40} height={40} alt="Ranking Icon" className={styles.mainSecsImg}/>
                                    <p>#0</p>
                                </div>
                                <div className={styles["score-display"]}>
                                    <p>Pontuação</p>
                                    <div className={styles["score-value"]}>
                                        <p>0</p>
                                        <Image src={coins.src} width={35} height={35} alt="Coins Icon"/>
                                    </div>
                                </div>
                            </div>
                            <div className={styles["score-actions"]}>
                                    {/* onClick="getQuestions()" */}
                                <button className={styles["action-btn"]} >
                                    <Image src={pensquare.src} width={20} height={20} alt="Exercises Icon" className={styles["action-btnImg"]}/>
                                    <p className={styles["action-btnP"]}>Fazer Exercicios</p>
                                </button>
                                {/* onClick="getAulas()" */}
                                <button className={styles["action-btn"]} onClick={() => {router.push('/aulas')}}>
                                    <Image src={classscene.src} width={20} height={20} alt="Subject Icon" className={styles["action-btnImg"]} />
                                    <p className={styles["action-btnP"]}>Aulas</p>
                                </button>
                                <button className={styles["action-btn"]}>
                                    <Image src={studying.src} width={20} height={20} alt="Test Icon" className={styles["action-btnImg"]}/>
                                    <p className={styles["action-btnP"]}>Testes grandes</p>
                                </button>
                            </div>
                        </section>

                        <section className={styles.mainSecs}>
                            <div className={styles["exercise-header"]}>
                                <div className={styles["exercise-info"]}>
                                    <Image src={book.src} width={40} height={40} alt="Book Icon"/>
                                    <p>0</p>
                                </div>
                                <div className={styles["exercise-streak"]}>
                                    <p>Exercicios feitos</p>
                                    <div className={styles["streak-display"]}>
                                        <p>0</p>
                                        <Image src={fire.src} width={40} height={40} alt="Fire Icon"/>
                                    </div>
                                </div>
                            </div>
                            <div className={styles["exercise-extra"]}>
                                <Image src={puzzle.src} width={40} height={40} alt="Extra Icon"/>
                                <div className={styles["extra-text"]}>
                                    <p className={styles["extra-textP"]}>Problema diário!</p>
                                </div>
                            </div>
                        </section>

                        <section className={styles.mainSecs}>
                            <div className={styles["leaderboard-header"]}>
                                <div className={styles["leaderboard-icon"]}>
                                    <Image src={trophy.src} width={40} height={40} alt="Leaderboard Icon"/>
                                </div>
                                <div className={styles["leaderboard-title"]}>
                                    <p className={styles["leaderboard-titleP"]}>Leaderboard</p>
                                </div>
                            </div>
                            <div>

                                <FixList items={leaderboard || []} layout="leaderboard" config={null} />
                                
                            </div>
                        </section>

                        <section className={styles.mainSecs}>
                            <button className={styles["goto-arduino"]}>
                                <Image src={circuit.src} alt="Circuit Icon" width={25} height={25} className={styles["goto-arduinoImg"]}/>
                                <p>Venha testar o Tubito!</p>
                            </button>
                        </section>

                        <section className={styles.mainSecs}>
                            <div className={styles["future-placeholder"]}>
                                <p className={styles["future-placeholderP"]}>Arduino chegando...</p>
                            </div>
                        </section>
                    </div>

                    <div className={styles.searchContent}>
                        <input className={styles.searchContentInput} type="search" placeholder="Procura geral..."/>
                    </div>
                </div>

                <footer className={styles.footer}>
                    <nav className={styles["footer-nav"]}></nav>
                    <nav className={styles["footer-nav"]}></nav>
                </footer>
            </div>
        </div>
    );
}