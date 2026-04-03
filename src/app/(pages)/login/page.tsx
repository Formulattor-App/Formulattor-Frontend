"use client";
import { useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import axios from 'axios';
import "boxicons/css/boxicons.min.css";
import Error from "../../../components/InternalReport";
import styles from "./Style.module.css";
import { useDemo } from "../../../context/Context";

export default function page() {

  const [errorCaught, setErrorCaught] = useState({
    caught: false,
    code: 200,
    message: "OK"
  });
  const [isRegister, setIsRegister] = useState(false);
  const [savedEmail, setSavedEmail] = useState("");
  const [savedPass, setPass] = useState("");
  const [savedName, setName] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const { isReg, contextEmail } = useDemo();

  useEffect(() => {
    // searchParams retorna string
    const flag = isReg;
    setIsRegister(flag);
    setSavedEmail(contextEmail);
  }, [searchParams]);

  const updateSettings = (user) => {
    if(!user?.settings){
      user.settings = {
        publicAccount: false,
        requestConfig: "default",
        foto: 1
      }
    }
  }
  
  const doLogin = () => {
    axios.post("http://localhost:5000/auth", {
      email: savedEmail,
      password: savedPass
    },
    {withCredentials: true,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    }
    ).then(response => {
        if(response.status === 200){
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("email", response.data.email);
          axios.get(`http://localhost:5000/user/${localStorage.getItem("email")}`).then(response => {
            console.log("Aqui ele mostra o usuário antes", response.data);
            updateSettings(response.data);
            console.log("Aqui ele mostra o usuário depois", response.data);
            axios.patch(`http://localhost:5000/user/update`, response.data, {withCredentials: true, 
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
              }
            });
          });
          return router.push(`/home`);
        }
      }).catch(error => {
        console.error("Erro: ", error);
        setErrorCaught({
          caught: true,
          code: error.response.status,
          message: error?.response?.data || "Erro"
        })
      })
  }

  const doSignUp = () => {
    axios.post("http://localhost:5000/sign-up", {
      name: savedName,
      email: savedEmail,
      password: savedPass
    }, {withCredentials: true, 
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if(response.data){
        if(response.status === 201){
          console.log("Retorno do back - " + response.data);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("email", response.data.email);
          return router.push('/cursos');
        }
      }
    }).catch(error => {
        console.error("Erro: ", error);
        setErrorCaught({
          caught: true,
          code: error.response.status,
          message: error?.response?.data || "Erro"
        })
      })
  }

  return (

    <div className={styles.body}>

      {errorCaught.caught && <Error code={errorCaught.code} message={errorCaught.message}/>}
      
      {!errorCaught.caught && (
        <div>
  
          <section className={styles.container}>
            {/* Login */}
            {!isRegister && (
              <div className={`${styles.formBox} ${styles.loginBox} ${styles.show}`}>
                <div className={styles.dataDiv}>
                  <h1>Login</h1>
                  <div className={styles.inputBox}>
                    <input
                      className={styles.inputBoxInput}
                      type="email"
                      onChange={(e) => setSavedEmail(e.target.value)}
                      value={savedEmail}
                      placeholder="Enter your E-Mail..."
                      autoComplete="on"
                      required={true}
                    />
                    <i className={`${styles.inputBoxI} bx bxs-envelope`}></i>
                  </div>
                  <div className={styles.inputBox}>
                    <input
                      className={styles.inputBoxInput}
                      type="password"
                      placeholder="Enter your password..."
                      onChange={(e) => setPass(e.target.value)}
                      value={savedPass}
                      autoComplete="on"
                      required={true}
                    />
                    <i className={`${styles.inputBoxI} bx bxs-key`}></i>
                  </div>
                  <button className={styles.btn} onClick={doLogin} >Login</button>
                </div>
              </div>
            )}
  
            {/* Cadastro */}
            {isRegister && (
              <div className={`${styles.formBox} ${styles.registerBox} ${styles.show}`}>
                <div className={styles.dataDiv}>
                  <h1>Register</h1>
                  <div className={styles.inputBox}>
                    <input
                      className={styles.inputBoxInput}
                      type="text"
                      name="name"
                      id="name"
                      value={savedName}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name..."
                      autoComplete="on"
                      required={true}
                    />
                    <i className={`${styles.inputBoxI} bx bxs-user`}></i>
                  </div>
  
                  <div className={styles.inputBox}>
                    <input
                      className={styles.inputBoxInput}
                      type="email"
                      name="email"
                      id="emailRegisInput"
                      onChange={(e) => setSavedEmail(e.target.value)}
                      value={savedEmail}
                      placeholder="Enter your E-Mail..."
                      autoComplete="on"
                      required={true}
                    />
                    <i className={`${styles.inputBoxI} bx bxs-envelope`}></i>
                  </div>
  
                  <div className={styles.inputBox}>
                    <input
                      className={styles.inputBoxInput}
                      type="password"
                      name="password"
                      id="passwordReg"
                      placeholder="Enter your password..."
                      onChange={(e) => setPass(e.target.value)}
                      value={savedPass}
                      autoComplete="on"
                      required={true}
                    />
                    <i className={`${styles.inputBoxI} bx bxs-key`}></i>
                  </div>
  
                  <button className={styles.btn} onClick={doSignUp}>
                    Register
                  </button>
                </div>
              </div>
            )}
  
            {/* Alternância */}
            <div className={styles["toggle-box"]}>
              {!isRegister ? (
  
                <div className={styles["toggle-panel"]}>
                <h1>Welcome again!</h1>
                <p className={styles["toggle-panelP"]}>Don't have an account?</p>
                <button className={styles.btn} onClick={() => setIsRegister(true)}>
                  Register
                </button>
              </div>
              ) : (
              <div className={styles["toggle-panel"]}>
                <h1>Hello, be welcome!</h1>
                <p className={styles["toggle-panelP"]}>Already have an account?</p>
                <button className={styles.btn} onClick={() => setIsRegister(false)}>
                  Login
                </button>
              </div>
            )}
            </div>
          </section>
        </div>
        
      )}
      </div>
  );
}