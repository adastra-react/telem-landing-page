import { useEffect } from 'react'
import styled from 'styled-components'
import { motion, useAnimation } from 'framer-motion';
import { useInView } from "react-intersection-observer";


const Title = styled.h2`
  font-size: 3rem;
  font-weight: 600;
`;

const Character = styled(motion.span)`
  font-size:  ${props => props.size || '16px'};
  font-weight: ${props => props.weight || '400'};
  color: ${props => props.color || '#fff'};
  font-family: ${props => props.font || 'Poppins'};
  margin-bottom: ${props => props.marginBottom || '0px'};
  letter-spacing: ${props => props.letterSpacing || '0px'};
`;

function AnimatedText({
  text,
  size,
  weight,
  color,
  font,
  marginBottom,
  letterSpacing
}) {

  // const text = 'Animated Text'; // This would normally be passed into this component as a prop!
  
  const ctrls = useAnimation();
  
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });
  
  useEffect(() => {
    if (inView) {
      ctrls.start("visible");
    }
    if (!inView) {
      ctrls.start("hidden");
    }
  }, [ctrls, inView]);
  
  const characterAnimation = {
    hidden: {
      opacity: 0,
      y: `0.25em`,
    },
    visible: {
      opacity: 1,
      y: `0em`,
      transition: {
        duration: 1,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    },
  };

  return (
    <Title aria-label={text} role="heading">
      {text.split(" ").map((character, index) => (
        <Character
          ref={ref}
          aria-hidden="true"
          key={index}
          initial="hidden"
          animate={ctrls}
          variants={characterAnimation}
          size={size}
          weight
          color
          font={font}
          marginBottom={marginBottom}
          letterSpacing
        >
          {character}
        </Character>
      ))}
    </Title>
  );
}

export default AnimatedText