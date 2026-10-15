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

type PictureProps = {
    user: any;
    size: number
}

const Picture: React.FC<PictureProps> = ({user, size}) => {
    const custom = user?.settings?.custom;
    const customUrl = typeof custom?.url === "string" ? custom.url : "";

    return(

        <div style={{margin: 10}}>

            {(user?.admin === true && custom?.enabled === true && customUrl !== "") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={customUrl} width={size} height={size} style={{borderRadius: 50, objectFit: "cover"}} alt="Foto de perfil personalizada"/>
            ) : (

                <div>

                    {(user?.settings?.foto === 1) && (
                        <Image src={rat.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 2) && (
                        <Image src={ghost.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 3) && (
                        <Image src={moon.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 4) && (
                        <Image src={snake.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 5) && (
                        <Image src={shell.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 6) && (
                        <Image src={witch.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 7) && (
                        <Image src={cactus.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
        
                    {(user?.settings?.foto === 8) && (
                        <Image src={morale.src} width={size} height={size} style={{borderRadius: 50}} alt="Profile Icon"/>
                    )}
                    
                </div>

            )}

        </div>

    )
}

export default Picture;