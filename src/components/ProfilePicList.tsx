import React from "react";

import rat from "../../public/Icons/ratPF.jpeg";
import ghost from "../../public/Icons/ghostPF.jpeg";
import snake from "../../public/Icons/snakePF.jpeg";
import moon from "../../public/Icons/moonPF.jpeg";
import shell from "../../public/Icons/shellPF.jpeg";
import witch from "../../public/Icons/witchPF.jpeg";
import cactus from "../../public/Icons/cactusPF.jpeg";
import morale from "../../public/Icons/moralePF.jpeg";

import Image from "next/image";

import styles from "./ProfilePicList.module.css";

const PictureList = ({setFoto}) => {

    return(
        <div className={styles.list}>
            <button onClick={() => setFoto(1)} title="rato">
                <Image src={rat.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(2)} title="fantasma">
                <Image src={ghost.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(3)} title="lua">
                <Image src={moon.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(4)} title="cobra">
                <Image src={snake.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(5)} title="concha">
                <Image src={shell.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(6)} title="bruxa">
                <Image src={witch.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>

            <button onClick={() => setFoto(7)} title="cacto">
                <Image src={cactus.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>
            
            <button onClick={() => setFoto(8)} title="dot">
                <Image src={morale.src} width={50} height={50} style={{borderRadius: 50}} alt="Profile Icon"/>
            </button>
        </div>
    )

}

export default PictureList;