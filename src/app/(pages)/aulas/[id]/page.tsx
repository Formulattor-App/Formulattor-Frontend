"use client"

import react from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter }  from "next/navigation";
import use from 'react';
import Error from "../../../../components/InternalReport";
import styles from "./Style.module.css";
import FixList from "../../../../components/FixList";

export default function Class({ params }: { params: Promise<{ id: string }> }) {

    const [errorCaught, setErrorCaught] = useState({
        caught: false,
        code: 200,
        message: "OK"
    });
    const [thisClass, setThisClass] = useState(null);
    const [token, setToken] = useState(null);
    const [question, setQuestion] = useState(null);
    const [hasQuestions, setHasQuestions] = useState(false);
    const [user, setUser] = useState();
    
    const router = useRouter();

    useEffect(() => {
        params.then(par => {
            axios.get(`http://localhost:5000/aulas/${par.id}`, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
                setThisClass(response.data);
            }).catch(error => {
                setErrorCaught({
                    caught: true,
                    code: error.response.status,
                    message: error.response.data
                });
            });
            setToken(localStorage.getItem("token"));
            axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
                setUser(response.data);
            });
        });
    }, []);
    
    // useEffect(() => {
    //     if(!user || !thisClass){
    //         console.log("Passando no if do useEffect");
    //         router.push("/login");
    //     }
    // }, [user, thisClass]);

    const getQuestion = () => {
        axios.get(`http://localhost:5000/aulas/${thisClass?.id}/perguntas`, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            // console.log(response.data);
            setQuestion(response.data);
            setHasQuestions(true);
        }).catch(error => {
            setErrorCaught({
                caught: true,
                code: error.response.status,
                message: error.response.data
            });
        });
    };

    const didIGetItRight = (classAns: boolean) => {
        alert(classAns === true ? "Acertou!" : "Ops, leia com atenção...");
    }

    return(
        <div className={styles.body}>
            {errorCaught.caught && <Error code={errorCaught.code} message={errorCaught.message}/>}
            
            {!errorCaught.caught && (
                <div>
                    <header className={styles.header}>
                        <button className={styles.btn} 
                        onClick={() => {router.push("/aulas")}}
                        >
                            Voltar
                        </button>

                        <p>Aula - {thisClass?.nome}</p>
                    </header>

                    <main className={styles.main}>
                        <section className={styles.secMain}>
                            
                            <p>
                                {thisClass?.contexto}
                            </p>
                        </section>

                        <div className={styles.secMain}>
                            {/* Duas sections em pé uma do lado da outra */}
                            <section className={styles.contentSect}>
                                <p>
                                    {thisClass?.conteudo_1}
                                </p>
                            </section>
                    
                            <section className={styles.contentSect}>
                                <p>
                                    {thisClass?.conteudo_2}
                                </p>
                            </section>
                        </div>

                        <div className={styles.secMain}>
                            {!hasQuestions && (<button className={styles.btn} onClick={getQuestion}>
                                Gerar Pergunta
                            </button>)}

                            <p className={styles.questP}>
                                {question?.Q?.enunciado || ""}
                            </p>

                            <div id="alternativas" className={styles.answQuest}>
                                <FixList config={didIGetItRight} layout="alternativas" items={question?.A}/>
                            </div>
                        </div>
                    </main>
                </div>
            )}
        </div> 
    )
}