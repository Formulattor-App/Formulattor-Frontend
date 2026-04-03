"use client"
import react from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import FixList from '../../../components/FixList';
import Error from '../../../components/InternalReport';
import styles from "./Style.module.css";
import { useRouter } from 'next/navigation';

export default function Classes(){

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [currentClasses, setCurrentClasses] = useState([]);  
    const [errorCaught, setErrorCaught] = useState({
        caught: false,
        code: 200,
        message: "OK"
    });
    // const userData = useLocation();
    const router = useRouter();
    



    useEffect(() => {
        setToken(localStorage.getItem("token"));
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            setUser(response.data);
        });
        axios.get(`http://localhost:5000/aulas`, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            setCurrentClasses(response.data);
        });
    }, []);


    

    const changeClasses = (url: string) => {
        axios.get(`http://localhost:5000/${url}`, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            setCurrentClasses(response.data);
        });
    }

    const classAttempt = (classId: number) => {
        axios.get(`http://localhost:5000/aulas/${classId}?id=${user?.id}`, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            console.log(response.status);
            if (response.status === 200)
                return router.push(`/aulas/${classId}`);
        }).catch(error => {
            console.log(error.response.data);
            if (error.response.status === 400){
                return router.push("/cursos");
            }
            else{
                setErrorCaught({
                    caught: false,
                    code: 200,
                    message: "OK"
                });
            }
        });
    }

    return(

        <div >

            {errorCaught.caught && <Error code={errorCaught.code} message={errorCaught.message}/>}
                  
            {!errorCaught.caught && (
                <div className={styles.body}>

                    <div className={styles.sidebar}>
                        <div className={styles.logo}>Formulattor</div>

                        <div className={styles["menu-item"]} onClick={() => {changeClasses(`minhas-aulas?id=${user?.id}`)}}><i className={styles["fa-solid"]}></i> Minhas aulas</div>
                        <div className={styles["menu-item"]}><i className={styles["fa-solid"]}></i> Videoaulas</div>
                        <div className={styles["menu-item"]}><i className={styles["fa-solid"]}></i> Notícias</div>
                    </div>

                    <div className={styles.main}>
                        <div className={styles["filter-buttons"]}>
                            <button className={styles["filter-btn"]} onClick={() => {changeClasses("aulas")}}>Todas as aulas</button>
                            <button className={styles["filter-btn"]} onClick={() => {changeClasses("aulas/materias/fisica")}}>Física</button>
                            <button className={styles["filter-btn"]} onClick={() => {changeClasses("aulas/materias/quimica")}}>Química</button>
                            <button className={styles["filter-btn"]} onClick={() => {changeClasses("aulas/materias/matematica")}}>Matemática</button>
                        </div>

                        <div className={styles.lessons} >
                            <FixList layout="aulas" items={currentClasses} config={classAttempt}/>
                        </div>

                    </div>

                    <div className={styles["right-panel"]}>
                        <div className={styles.status}>
                            <div><i className={`${styles["fa-solid"]} fa-crown`}></i><div>0</div></div>
                            <div><i className={`${styles["fa-solid"]} fa-fire`}></i><div>0</div></div>
                            <div><i className={`${styles["fa-solid"]} fa-gem`}></i><div>0</div></div>
                        </div>

                        <div className={styles.duo}>
                            <i className={`${styles["fa-solid"]} fa-frog`}></i>
                            <p>Parabéns! Você completou suas tarefas de hoje.</p>
                        </div>

                        <div className={styles.league}>
                            <h3>Top 3 Diário</h3>
                            <div className={styles["rank-list"]}>
                                <div className={styles.rank}><span>1. _____</span><span>0 Pontos</span></div>
                                <div className={styles.rank}><span>2. _____</span><span>0 Pontos</span></div>
                                <div className={styles.rank}><span>3. _____</span><span>0 Pontos</span></div>
                            </div>
                        </div>

                        <div className={styles.progress}>
                            <h4>Barra de XP</h4>
                            <div className={styles.bar}><div className={styles["bar-fill"]}></div></div>
                        </div>
                    </div>
                </div>
                )}
        </div>
    )
}