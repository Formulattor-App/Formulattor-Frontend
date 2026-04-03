"use client"
import react from 'react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from "./Style.module.css";
import Loading from '../../../components/Loading';
import PictureList from '../../../components/ProfilePicList';
import Image from 'next/image';

import axios from 'axios';

export default function Settings(){
    const [user, setUser] = useState(null);
    const [updated, setUpdated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isCustomImgValid, setIsCustomImgValid] = useState(false);
    const [choosingPicture, setChoosingPicture] = useState(false);
    const navigation = useRouter();

    const setFoto = (picId: number): void => {
        setUser({
            ...user,
            settings: {
                ...user?.settings,
                foto: picId
            }
        });
        setChoosingPicture(false);
    }

    function backScreen() {
        navigation.push("/home");
    }

    const updateUser = () => {
        if(user.nome != ""){

        // ============== TRECHO EM TESTE ============== //

            let updatedUser = user;

            if(user.settings?.custom){
                if (user.settings.custom.url === "") {
                    updatedUser.settings.custom.enabled = false;
                }
    
                if(!isCustomImgValid && updatedUser.settings.custom.url == ''){
                    updatedUser.settings.custom.enabled = false;
                    updatedUser.settings.custom.url = "";
                }
            }

        // ============== TRECHO EM TESTE ============== //

            axios.patch(`http://localhost:5000/user/update`, updatedUser, {
                withCredentials: true,
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json'
                }
            }
        
            ).then(response => {
                setUpdated(false);
                // console.log("Usuário mudou.\nIs it the same: ", JSON.stringify(user) != JSON.stringify(response.data))
            });
        }
        else
            axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
                setUser({...user, nome: response.data.nome});
            });
    }

    useEffect(() => {
        // localStorage.getItem("email");
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            setUser(response.data);
        }).finally(() => {
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        // console.log(updated);
        axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            // console.log(JSON.stringify(user) != JSON.stringify(response.data));
            setUpdated(JSON.stringify(user) != JSON.stringify(response.data));
        });
    }, [user]);

    return(
        <>
            {(!loading) ? (
                <div className={styles.body}>
                    <button className={styles.backBtn} onClick={backScreen}>
                        <p>
                            Voltar
                        </p>
                    </button>
                    <div className={styles.content}>

                        <div className={styles.usernameDiv}>
                            <p className={styles.textLabel}>Nome de usuário:</p>

                            <input
                                className={styles.usernameInput}
                                placeholder="Alterar nome"
                                onChange={(e) => setUser({...user, nome: e.target.value})}
                                value={user?.nome}
                            >
                            </input>
                        </div>

                        <div className={styles.checkboxDiv}>
                            <p className={styles.textLabel}>Conta pública:</p>
                            <input
                                placeholder="Visibilidade da conta"
                                type="checkbox"
                                checked={user?.settings?.publicAccount ?? false} 
                                onChange={(e) =>
                                    setUser({
                                        ...user,
                                        settings: {
                                            ...user?.settings,
                                            publicAccount: e.target.checked
                                        }
                                    })
                                }
                            >
                            </input>
                        </div>

                        <>
                            {(choosingPicture) ? (
                                <PictureList setFoto={setFoto}/>
                            ) : (
                                <button onClick={() => {setChoosingPicture(true)}}>Escolher foto</button>
                            )}
                        </>

                        {(user?.settings?.custom) && (
                            <div className={styles.checkboxDiv}>
                                <p className={styles.textLabel}><span className={styles.devLabel}>[DEV]</span> Usar foto personalizada:</p>
                                <input
                                    placeholder="[DEV] Usar foto personalizada"
                                    type="checkbox"
                                    checked={user?.settings?.custom?.enabled ?? false} 
                                    onChange={(e) =>
                                        setUser(user => ({
                                            ...user, settings: {
                                                ...user?.settings, custom: {
                                                    ...user?.settings?.custom,
                                                    enabled: e.target.checked
                                                }
                                            }
                                        }))
                                    }
                                >
                                </input>
                            </div>
                        )}

                        {(user?.settings?.custom?.enabled) && (
                            <div>

                                <div className={styles.usernameDiv}>
                                    <p className={styles.textLabel}>
                                        URL de foto personalizada:
                                    </p>
                                    <input
                                        className={styles.usernameInput}
                                        placeholder="URL de foto personalizada (Ctrl + V apenas)"
                                        onChange={(e) => setUser(user => ({
                                                    ...user, settings: {
                                                        ...user?.settings, custom: {
                                                            ...user?.settings?.custom,
                                                            url: e.target.value
                                                        }
                                                    }
                                                }))}
                                        value={user?.settings?.custom?.url}
                                    >
                                    </input>
                                </div>
                                {(user?.settings?.custom?.url != "") && (
                                    <div className={styles.imageBorder}>
                                        <Image src={user?.settings?.custom?.url} alt="Your custom picture here" height={100} width={100} className={styles.prevPfp}
                                            onLoad={() => {
                                                setIsCustomImgValid(true);
                                            }}
                                            onError={() => {
                                                alert("Por favor, insira uma URL válida! (use Ctrl + V)");
                                                setUser(user => ({
                                                    ...user, settings: {
                                                        ...user?.settings, custom: {
                                                            ...user?.settings?.custom,
                                                            url: ""
                                                        }
                                                    }
                                                }))
                                                setIsCustomImgValid(false);
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {user?.settings?.publicAccount ? (
                            <select
                                className={styles.usernameInput}
                                title="Solicitações de amizade"
                                value={user?.settings?.requestConfig}
                                onChange={(e) =>
                                    setUser({
                                        ...user,
                                        settings: {
                                            ...user?.settings,
                                            requestConfig: e.target.value
                                        }
                                    })
                                }
                            >
                                <option value="default">Padrão (receber solicitações)</option>
                                <option value="isolate">Não quero receber solicitações</option>
                                <option value="friendly">Aceitar todas as solicitações</option>
                            </select>
                        ) : (
                            <select
                                className={styles.usernameInput}
                                title="Solicitações de amizade"
                                value={user?.settings?.requestConfig}
                                onChange={(e) =>
                                    setUser({
                                        ...user,
                                        settings: {
                                            ...user?.settings,
                                            requestConfig: e.target.value
                                        }
                                    })
                                }
                            >
                                <option value="default">Padrão (receber solicitações)</option>
                                <option value="isolate">Não quero receber solicitações</option>
                            </select>
                        )}

                        {updated && <button className={styles.updateButton} onClick={updateUser}>Atualizar</button>}
                    </div>

                </div>


            ) : (
                <Loading type="spinner" size={200} message="Carregando configurações..."/>
            )}
        </>
    )
}