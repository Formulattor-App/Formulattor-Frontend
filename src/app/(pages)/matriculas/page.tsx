"use client"
import react from 'react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from "./Style.module.css";
import FixList from '../../../components/FixList';

import axios from 'axios';

export default function UserCourses(){

    const [userCourses, setUserCourses] = useState([]);
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const router = useRouter();
    
    const resolveSubject = (subjectId: number) => {
        if (subjectId === 1)
            return "Física";
        else if (subjectId === 2)
            return "Química";
        else if (subjectId === 3)
            return "Matemática";
    }

    useEffect(() => {
        setToken(localStorage.getItem("token"));
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            setUser(response.data);
        });
    }, []);

    useEffect(() => {
        try{
            axios.get(`http://localhost:5000/enrollments/${user?.id}`, {
                withCredentials: true,
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json'
                }
            }).then(response => {
                // console.log(response.data);
                setUserCourses(response.data);
            });
        }
        catch(error){
            // navigate("/login", { state: { isRegistering: false } });
            console.error("Erro: ", error);
        };
    }, [user]);

    return(

        <div>
            <main className={styles.main}>

                <FixList items={userCourses} layout="matriculas" config={resolveSubject}/>
                
            </main>

            <button className={styles.getCursos} onClick={() => {
                // console.log("getCursos");
                router.push('/cursos');
            }
            }>Ver mais cursos</button>
        </div>

    )
}