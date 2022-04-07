import React, { useEffect, useState, Suspense, useRef } from 'react';
import './ThreeSection.css';
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber';
import TelemGate from '../../assets/models/TelemGate';
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import Avatar from '../../assets/images/avatar.png';
import RaspberryPiLogo from '../../assets/images/SVG/raspberry-pi-logo.svg';
import CheckIcon from '../../assets/images/SVG/check.svg';

function ThreeSection() {

  const CameraController = () => {
    const { camera, gl } = useThree();
    useEffect(
      () => {
        const controls = new OrbitControls(camera, gl.domElement);
  
        controls.minDistance = 95;
        controls.maxDistance = 140;
        return () => {
          controls.dispose();
        };
      },
      [camera, gl]
    );
    // console.log(camera.position);
    return null;
  };

  return (
    <div className='three-section'>
        <section className="three-section-cont" >
            <div className='three-section-header-cont'>
                <h2 className="three-section-header">Our Gateway</h2>
            </div>
            <div className="thee-section-model-cont">
                <div className="three-section-model-1">
                    <div className="para-heading-section-cont">
                        <div className="para-sub-section-content-cont">
                            <p className='para-heading-section-content'>Telem Gate <em>/</em> <span>Gateway</span><em>/</em> <span>Powered By</span></p>
                            <a className='rasp-pi-ref' href="https://www.raspberrypi.org/" target='_blank'><img className='rasp-pi-img' src={RaspberryPiLogo} alt="" srcset="" /></a>
                        </div>
                    </div>
                    <div className="content-cont">
                      <div className='three-section-paragraph-cont'>
                        <ul className='three-section-ul'>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Realtime system control over a peer to peer connection.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Device isolation(Allows only gateway to have internet connectivity and not paired devices).</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Pulls Regular patches and security updates.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Connects with telem management and control app easily.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Reports potential downtime and error to troubleshoot, diagnosed, and fixed.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Custom automation.</p>
                            </div>
                          </li>
                        </ul>
                        {/* <p className='three-section-paragraph' >"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum in doloribus nisi neque, architecto aspernatur, voluptatibus et soluta eius culpa blanditiis numquam vel exercitationem quas! Animi sapiente libero tempore ea!"</p> */}
                      </div>
                    </div>
                </div>
                <div className="three-section-model-2">
                <Canvas
                 dpr={[1, 2]} 
                 camera={{ position: [0, 90, 0], fov: 70 }}
                 gl={{ antialias: 10, alpha: true }}
                 >
                    <CameraController />
                    <pointLight position={[10, 100, 10]} />
                    <pointLight position={[-10, -100, -10]} />
                    <pointLight position={[100, 0, 100]} />
                    <ambientLight intensity={0.9} />
                        <Suspense fallback={null}>
                            <TelemGate />
                        </Suspense>
                </Canvas>
                </div>
            </div>
        </section>
    </div>
  )
}

export default ThreeSection