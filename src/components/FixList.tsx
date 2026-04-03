import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import mainMenu from "../app/(pages)/home/Style.module.css";
import tClass from "../app/(pages)/aulas/Style.module.css";
import classes from "../app/(pages)/aulas/Style.module.css";
import userCourses from "../app/(pages)/matriculas/Style.module.css";
import friends from "../app/(pages)/amizades/Style.module.css";
import styles from "./FixList.module.css";

// usar isso enquanto não tiver foto de perfil no site
import Image from "next/image";
import Picture from "./ProfilePicture";

type ListProps = {
    items: any
    config: any
    layout: string
};

const List: React.FC<ListProps> = ({ items, config, layout }) => {

    const [user, setUser] = useState(null);
    const [userFriendReqs, setUserFriendReqs] = useState(null);

    // const sendRequest = (email_dest: string) => {
    //     axios.post("http://localhost:5000/friends/send_request", {
    //         recipientEmail: email_dest,
    //         senderEmail: user.email
    //     },  
    //     {
    //         withCredentials: true,
    //         headers: {
    //             'Authorization': `Bearer ${localStorage.getItem('token')}`,
    //             'Content-Type': 'application/json'
    //         }}
    // ).finally(() => {
    //     setAction(!action);
    // })}

    function resolveReqId(email: string) {
        const form = userFriendReqs.completeForms.find(
            (data) => data.email_destinatario === email
        );
        return form?.id;
    }

    useEffect(() => {
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            setUser(response.data);
        })
    }, []);

    useEffect(() => {
        axios.get(`http://localhost:5000/friends/sent_requests/${user?.email}`,{
            withCredentials: true,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        }).then(response => {
            let dataArr = [];
            if(Array.isArray(response.data))
                response.data.forEach((data: any) => {
                    dataArr.push(data.email_destinatario);
                });

            setUserFriendReqs({
                emails: dataArr,
                completeForms: response.data
            });
        });
    }, [user]);

    return (
        <>
            {Array.isArray(items) && items.map((item, index) => (
                <div className={styles[layout]} key={index}>



                    {(layout == "leaderboard") && (
                        <div className={mainMenu["virtuoso-container"]}>
                            <p className={mainMenu["leaderboard-text"]}>
                                {item.nome} - {item.pontuacao}
                            </p>
                        </div>
                    )}



                    {(layout == "alternativas") && (
                        <div className={mainMenu["virtuoso-container"]}
                        >
                            <button className={tClass.btn} onClick={() => config(item?.verdadeira)}>
                                <p className="">{item?.resposta}</p>
                            </button>
                        </div>
                    )}



                    {(layout == "matriculas") && (
                        <div className={userCourses["virtuoso-container"]}
                            style={{ height: 350, width: 1120, overflowX: "hidden"}}
                        >
                            <div className={userCourses.mainSection}>
                                <h2 className={userCourses.mainSectionh2}>Matricula: {item?.id}</h2>
                                <p className={userCourses.mainSectionP}>{`Usuário: ${user?.nome} (${user?.email})`}</p>
                                <p className={userCourses.mainSectionP}>Matéria: {`${config(item?.materia_id)} (${item?.materia_id})`}</p>
                                <p className={userCourses.mainSectionP}>Data: {new Date(item?.data_matricula).toLocaleString("pt-BR")}</p>
                            </div>
                        </div>
                    )}



                    {(layout == "aulas") && (
                        <button className={classes.lesson} onClick={() => config(item.id)}>
                            <i className=""></i>
                            <span>{item.nome}</span>
                        </button>
                    )}



                    {(layout == "pedidos-enviados") && (
                        <div className={friends.sentList}>
                            <i className={friends.listText}>Você solicitou uma nova amizade para {`'${item?.outro_nome}' (${item?.email_destinatario})`}</i>
                            <button className={friends.deleteReq} onClick={() => config(item?.id)}>X</button>
                        </div>
                    )} 



                    {(layout == "pedidos-recebidos") && (
                        <div className={friends.receivedList}>
                            <i className={friends.listText}>Você recebeu uma nova solicitação de amizade de {`'${item?.outro_nome}' (${item?.email_remetente})`}</i>
                            <div className={friends.requestBtn}>
                                <button className={friends.deleteReq} onClick={() => config[1](item?.id)}>X</button>
                                <button className={friends.acceptReq} onClick={() => config[0](item?.id)}>V</button>
                            </div>
                        </div>
                    )}



                    {(layout == "amigos") && (
                        <div className={friends.sentList}>
                            <Picture user={item} size={65}/>
                            <p className={friends.listText}>{item?.nome}</p>
                            <div className={friends.friendBtn}>
                                <button className={friends.seeProfileBtn} onClick={() => alert(`Ir para 'profile/${item.email}'`)}>Ver perfil</button>
                                <button className={friends.removeFriendBtn} onClick={() => {
                                        config(user.email, item?.email);
                                        // alert(`Deve remover ${item?.email} das amizades de ${user.email} (e vice-versa)`);
                                    }
                                }>Remover amigo</button>
                            </div>
                        </div>
                    )} 



                    {(layout == "buscar-usuarios") && (
                        <div className={friends.sentList}>
                            <Picture user={item} size={50}/>
                            <p className={friends.listText}>{`${item?.nome} (${item?.email})`}</p>
                            
                            
                            {(item?.email !== user?.email) && (
                                <div>

                                    {!(user?.email_amizades?.includes(item?.email)) && (
                                        
                                        <div>
                                            {(userFriendReqs?.emails?.includes(item?.email)) && (
                                                 <button className={friends.cancelReqBtn} onClick={() => {
                                                    const id = resolveReqId(item?.email);
                                                    config[0](id);
                                                }}>Cancelar pedido</button>
                                             )}
                                            {!(userFriendReqs?.emails?.includes(item?.email)) && (
                                                <div>
                                                    {!(item?.settings?.requestConfig === "isolate") && (
                                                        <button className={friends.addFriendBtn} onClick={() => {
                                                            // alert(JSON.stringify(item));
                                                            // alert(item?.settings?.requestConfig);
                                                            if(item.settings.requestConfig === "default"){
                                                                config[1](item?.email);
                                                            }
                                                            else{
                                                                config[2](user, item);
                                                            }
                                                        }
                                                    }>Adicionar amigo</button>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
    
                                    {(user?.email_amizades?.includes(item?.email)) && (
                                        <button className={friends.alrFriendBtn}>Vocês são amigos</button>
                                    )}
                                </div>
                            )}

                            {(item?.email == user?.email) && (
                                <button className={friends.thatsYouBtn}>Este é você!</button>
                            )}
                            
                        </div>
                    )} 
                </div>
            ))}
        </>
    );
    };

export default List;