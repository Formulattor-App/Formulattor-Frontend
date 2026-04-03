import React from "react";
import Image from "next/image";

type ErrorProps = {
  code: number;
  message: string
};

import styles from "./Error.module.css";

import e400 from "../../public/400.png";
import e401 from "../../public/401.png";
import e404 from "../../public/404.png";
import e500 from "../../public/500.png";

const Error: React.FC<ErrorProps> = ({code, message}) => {
    
    const resolveImage = () => {
        if (code === 400)
            return e400;
        else if (code === 401)
            return e401;
        else if (code === 500)
            return e500;
        else
            return e404;
    }

    const usable = resolveImage();
    
    return(
        <div>

            <div className={styles.content}>

                <div>
                    <div className={styles.text}>
                        <h2>{message}</h2>
                    </div>
                </div>

                <div className={styles.horizontalDiv}>
                    <div>
                        <p className={styles.status}>{code}</p>
                        <Image className={styles.errorImg} height={250} width={250} src={usable.src} draggable="false" alt="Imagem de erro" />
                    </div>

                    <button className={styles.reload} onClick={() => {
                        window.location.reload();
                    }}>
                        Recarregar
                    </button>
                </div>

            </div>
        </div>

    )
}

export default Error;