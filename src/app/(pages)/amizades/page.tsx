"use client"
import { useEffect, useState } from "react";
import styles from "./Style.module.css";
import FixList from "../../../components/FixList";
import axios from 'axios';
import Loading from "../../../components/Loading";

export default function Friendships(){

    const [view, setView] = useState("friends");
    const [user, setUser] = useState(null);
    const [accountFilter, setAccountFilter] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [action, setAction] = useState(true);
    
    const [friends, setFriends] = useState([]);
    const [receivedReq, setReceivedReq] = useState([]);
    const [sentReq, setSentReq] = useState([]);
    const [friendEmails, setFriendEmails] = useState(null);

    async function resolveEmail (email: string){
        const user = (await axios.get(`http://localhost:5000/user/${email}`)).data;
        return user;
    }

    const redoLoading = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 4000);
    }

    const acceptRequest = async (id: number) => {
        // console.log(id);
        await axios.post(`http://localhost:5000/friends/accept/${id}`,{}, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            alert(response.data);
        })
        .finally(() => {setTimeout(() => setAction(!action), 150)});
    }

    const friendlyAdd = (user, friend) => {
        axios.post("http://localhost:5000/friends/add_friendly", {
            user_email: user?.email,
            friend_email: friend?.email
        }, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).finally(() => {
            redoLoading();
            setTimeout(() => setAction(!action), 500);
        });
    }

    const denyRequest = async (id: number) => {
        await axios.delete(`http://localhost:5000/friends/requests/delete/${id}`).then(response => {setLoading(true)})
        .finally(() => {
            redoLoading();
            setTimeout(() => setAction(!action), 150);
        });
    }

    const sendRequest = (email_dest: string) => {
        axios.post("http://localhost:5000/friends/send_request", {
            recipientEmail: email_dest,
            senderEmail: user.email
        },  
        {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }}
    ).finally(() => {
        setAction(!action);
    })}

    const removeFriendship = (email_user: string, email_friend: string) => {
        axios.post("http://localhost:5000/friends/remove", {
            user_email: email_user,
            friend_email: email_friend
        }, {
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).finally(() => {
            redoLoading();
            setTimeout(() => setAction(!action), 500);
        });
    }

    const resolveFriendReqs = async (optional: any[], reqSide: string) => {
        // console.log(optional);
        let reqArr = [];
        optional?.forEach(async (req) => {
            if(reqSide === "sender")
                await resolveEmail(req.email_destinatario).then(response => {
                    // console.log(response);
                    req.outro_nome = response?.nome;
                });
            else if (reqSide === "recipient")
                await resolveEmail(req.email_remetente).then(response => {
                    // console.log(response);
                    req.outro_nome = response?.nome;
                });

            // console.log(req.outro_nome);
            reqArr.push(req);
            // console.log(req);
        });
        return reqArr;
    }

    useEffect(() => {
        if(Array.isArray(friendEmails)){
            let friendArr = [];
            friendEmails?.forEach( async (friend: string) => {
                friend = await resolveEmail(friend);
                friendArr.push(friend);
            });
            // console.log(friendArr);
            setFriends(friendArr);
        }
    }, [friendEmails]);

    useEffect(() => {
        redoLoading();
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            // console.log(response.data);
            setUser(response.data);
        }).finally(() => {setTimeout(() => setLoading(false), 4000)});;
    }, []);

    useEffect(() => {
        redoLoading();
        axios.get(`http://localhost:5000/friends/received_requests/${user?.email}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(async response => {
            // console.log(response.data);
            if(Array.isArray(response.data))
                setReceivedReq(await resolveFriendReqs(response.data, "recipient"));
            setReceivedReq(response.data);
        }).finally(() => {setTimeout(() => setLoading(false), receivedReq.length * 500)});;
    }, [user, view, action]);

    useEffect(() => {
        redoLoading();
        axios.get(`http://localhost:5000/user/friends/${user?.email}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            setLoading(true);
            setFriendEmails(response.data);
        }).finally(() => {setTimeout(() => setLoading(false), friends.length * 2000)});;
    }, [user, view, action]);

    useEffect(() => {
        redoLoading();
        axios.get(`http://localhost:5000/friends/sent_requests/${user?.email}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(async response => {
            if(Array.isArray(response.data))
                setSentReq(await resolveFriendReqs(response.data, "sender"));
            setSentReq(response.data);
        }).finally(() => {setTimeout(() => setLoading(false), sentReq.length * 1000)});;
    }, [user, view, action]);

    useEffect(() => {
        redoLoading();
        axios.get(`http://localhost:5000/users/${accountFilter}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            } 
        }).then(response => {
            // console.log(response.data);
            setUsers(response.data);
        }).finally(() => {setTimeout(() => setLoading(false), users.length * 500)});;
    }, [accountFilter]);

    return(
        <div className={styles.container}>

            <div className={styles.btnDiv}>
                <button className={styles.filterBtn} onClick={() => setView("friends")}>Ver amigos</button>
                <button className={styles.filterBtn} onClick={() => setView("received")}>Ver pedidos recebidos</button>
                <button className={styles.filterBtn} onClick={() => setView("sent")}>Ver pedidos enviados</button>
                <button className={styles.filterBtn} onClick={() => setView("sendNew")}>Enviar novo pedido</button>
            </div>

            {view == "friends" && (
                <div>
                    <p className={styles.contentTitle}>Amigos</p>
                    {(!loading) ? (
                        <div className={styles.mainContent}>
                            {Array.isArray(friendEmails) === false && (<p className={styles.noContentText}>{friendEmails}</p>)}
                            {Array.isArray(friendEmails) === true && (
                                <FixList layout="amigos" items={friends} config={removeFriendship}/>
                            )}
                        </div>

                    ) : (
                        <Loading type="spinner" size={150} message="Carregando amizades..."/>
                    )}
                </div>
            )}

            {view == "received" && (
                <div>
                    <p className={styles.contentTitle}>Pedidos recebidos</p>
                    {(!loading) ? (
                        <div className={styles.mainContent}>
                            {Array.isArray(receivedReq) === false && (<p className={styles.noContentText}>{receivedReq}</p>)}
                            {Array.isArray(receivedReq) === true && (
                                <FixList layout="pedidos-recebidos" items={receivedReq} config={[acceptRequest, denyRequest]}/>
                            )}
                        </div>

                    ):(
                        <Loading type="spinner" size={150} message="Carregando pedidos..."/>
                    )}
                </div>
            )}

            {view == "sent" && (
                <div>
                    <p className={styles.contentTitle}>Pedidos enviados</p>
                    {(!loading) ? (
                        <div className={styles.mainContent}>
                            {Array.isArray(sentReq) === false && (<p className={styles.noContentText}>{sentReq}</p>)}
                            {(Array.isArray(sentReq) === true || !sentReq) && (
                                <FixList layout="pedidos-enviados" items={sentReq} config={denyRequest}/>
                            )}
                        </div>
                    ) : (
                        <Loading type="spinner" size={150} message="Carregando pedidos..."/>
                    )}
                </div>
            )}

            {view == "sendNew" && (
                <div>
                    <input
                        className={styles.filterInput}
                        placeholder="Filtrar buscas por email ou nome"
                        value={accountFilter}
                        onChange={(e) => setAccountFilter(e.target.value)}
                    />
                    {(!loading) ? (
                        <div className={styles.mainContent}>
                            <FixList layout="buscar-usuarios" items={users} config={[denyRequest, sendRequest, friendlyAdd]}/>
                        </div>

                    ) : (
                        <Loading type="spinner" size={150} message="Carregando usuários..."/>
                    )}
                </div>
            )}

        </div>
    )

}