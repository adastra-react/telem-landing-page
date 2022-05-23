import React, { useEffect, useState, Suspense, useRef } from 'react';
import './ThreeSection.css';
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber';
import TelemGate from '../TelemGate/TelemGate';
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
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Securely Connects to telem management and control app.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Device isolation(Allows devices connected to gateway not have internet traffic).</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Gateway access the telem network for regular udpates.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Gateway reports potential downtime and errors to technicain to be analyzed fixed.</p>
                            </div>
                          </li>
                          <li className='three-section-list'>
                            <div className='three-section-list-inner-div'>
                              <img className='three-section-list-item' src={CheckIcon} alt="" srcset="" /> <p className='three-section-paragraph'>Add smart devices.</p>
                            </div>
                          </li>
                        </ul>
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