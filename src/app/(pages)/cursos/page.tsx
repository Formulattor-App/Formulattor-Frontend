"use client"
import react from 'react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import styles from "./Style.module.css";
import Error from '../../../components/InternalReport';

import math from "../../../../public/MathIcon.png";
import phys from "../../../../public/FisIcon.png";
import chem from "../../../../public/CheIcon.png";
import axios from 'axios';
import Image from 'next/image';
export default function CoursesList(){

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [errorCaught, setErrorCaught] = useState({
        caught: false,
        code: 200,
        message: "OK"
    });

    const router = useRouter();

    useEffect(() => {
        setToken(localStorage.getItem("token"));
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            setUser(response.data);
        });
    }, []);

    const getFirstName = (name: string) => {
        return name?.split(' ')[0];
    }

    const selectSubject = (valor: number) => {
        axios.post('http://localhost:5000/enroll', {
            subject_id: valor,
            email: user?.email    
        }, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            console.log('Resposta do servidor:', response.data);
            if(response.status === 201){
                router.push('/home');
            }
        })
        .catch(error => {
            setErrorCaught({
                caught: true,
                code: error.response.status,
                message: error.response.data
            })
        })
    }

    return(
        <div className={styles.body}>
            {errorCaught.caught && <Error code={errorCaught.code} message={errorCaught.message}/>}
      
            {!errorCaught.caught && (
                <div>
                    <div className={styles.container}>

                        <div className={styles.behindBody}></div>
                        <div className={styles.threeJs3D}></div>
                        <header className={styles.header}>
                            <p className={styles.headerP}>Olá, seja bem vindo {getFirstName(user?.nome)}</p>
                        </header>
                        <main className={styles.main}>
                            <section id="fis" className={styles.secOp} onClick={() => selectSubject(1)}>
                                <Image src={phys.src} height={225} width={225} alt="Fisics"/>
                            </section>

                            <section id="qui" className={styles.secOp} onClick={() => selectSubject(2)}>
                                <Image src={chem.src} height={225} width={225} alt="Chemistry"/>
                            </section>

                            <section id="mat" className={styles.secOp} onClick={() => selectSubject(3)}>
                                <Image src={math.src} height={225} width={225} alt="Math"/>
                            </section>
                        </main>
                    </div>
                </div>
            )}
        </div>
    )
}