import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    /* background-color: red; */
`

const style = {
    width: 50,
    height: 50,
    opacity: 1,
    margin: 8,
    borderRadius: 0,
    display: "inline-block",
    background: "#35a9d5",
}
  
const variants = {
    start: {
        scale: 0.2,
        rotate: 0,
    },
    end: {
        scale: 1,
        rotate: 360,
    },
}

export default function Loader(props) {
    return (
        <LoaderContainer>
          <motion.div
                    style={style}
                    variants={variants}
                    initial={"start"}
                    animate={"end"}
                    transition={{    
                      repeat: "Infinity",
                      repeatType: "reverse",
                      ease: "anticipate",
                      duration: 1, 
                      delay: 0
                    }}
                />
          <motion.div
                    style={style}
                    variants={variants}
                    initial={"start"}
                    animate={"end"}
                    transition={{    
                      repeat: "Infinity",
                      repeatType: "reverse",
                      ease: "anticipate",
                      duration: 1, 
                      delay: 0.2
                    }}
                />
          <motion.div
                    style={style}
                    variants={variants}
                    initial={"start"}
                    animate={"end"}
                    transition={{    
                      repeat: "Infinity",
                      repeatType: "reverse",
                      ease: "anticipate",
                      duration: 1, 
                      delay: 0.4
                    }}
                />
          <motion.div
                    style={style}
                    variants={variants}
                    initial={"start"}
                    animate={"end"}
                    transition={{    
                      repeat: "Infinity",
                      repeatType: "reverse",
                      ease: "anticipate",
                      duration: 1, 
                      delay: 0.6
                    }}
                />
          <motion.div
                    style={style}
                    variants={variants}
                    initial={"start"}
                    animate={"end"}
                    transition={{    
                      repeat: "Infinity",
                      repeatType: "reverse",
                      ease: "anticipate",
                      duration: 1, 
                      delay: 0.8
                    }}
                />    
        </LoaderContainer>
    )
}