import React from 'react'
import './Imaging.css'
import Rect4 from '../skinstric assets/005/Rectangle 4.svg'
import Rect5 from '../skinstric assets/005/Rectangle 5.svg'
import Rect6 from '../skinstric assets/005/Rectangle 6.svg'
import ScanBtn from '../skinstric assets/005/camera-icon.svg'
import GalleryBtn from '../skinstric assets/005/gallery-icon.svg'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useState } from 'react'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import emptyRect from '../skinstric assets/000/rect-button-no-arrow.svg'
import { Link } from 'react-router-dom'
import rightStick from '../skinstric assets/005/stick-r.svg'
import leftStick from '../skinstric assets/005/stick-l.svg'


export const Imaging = () => {
    const rectRef1 = useRef(null)
    const rectRef2 = useRef(null)
    const rectRef3 = useRef(null)
    const rectRef4 = useRef(null)
    const rectRef5 = useRef(null)
    const rectRef6 = useRef(null)


    useGSAP(() => {

        gsap.to(rectRef1.current, {
            duration: 30,
            rotation: 360,
            ease: "none",
            repeat: -1
        })

        gsap.to(rectRef2.current, {
            duration: 40,
            rotation: 360,
            ease: "none",
            repeat: -1
        })

        gsap.to(rectRef3.current, {
            duration: 50,
            rotation: 360,
            ease: "none",
            repeat: -1
        })
        gsap.to(rectRef4.current, {
            duration: 30,
            rotation: 360,
            ease: "none",
            repeat: -1
        })

        gsap.to(rectRef5.current, {
            duration: 40,
            rotation: 360,
            ease: "none",
            repeat: -1
        })

        gsap.to(rectRef6.current, {
            duration: 50,
            rotation: 360,
            ease: "none",
            repeat: -1
        })
    })


    return (
        <div className='page-wrapper'>
            <div className="imaging-wrapper">
                <div className='boldtext'>TO START ANALYSIS
                    
                </div>

            </div>
            <div className="camera-wrapper">
                <div className="Scan-wrapper">
                    <div className="scan-container">
                        <img src={Rect4} className="rectangle rectangle1" alt="" ref={rectRef1} />
                        <img src={Rect5} className="rectangle rectangle2" alt="" ref={rectRef2} />
                        <img src={Rect6} className="rectangle rectangle3" alt="" ref={rectRef3} />
                    </div>
                    <div className="scan-button-wrapper">
                        <div className="scan-icon-container">
                            <button className='button-wrapper'>
                                <img src={ScanBtn} className="scan-btn" alt="" />
                            </button>
                            <div className="right-pointer-wrapper">
                                <img src={rightStick} className="right-stick" alt="" />
                                <div className="scan-label">
                                    <p>ALLOW A.I.</p>
                                    <p>TO SCAN YOUR FACE</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="gallery-wrapper">
                    <div className="gallery-container">
                        <img src={Rect4} className="rectangle rectangle1" alt="" ref={rectRef4} />
                        <img src={Rect5} className="rectangle rectangle2" alt="" ref={rectRef5} />
                        <img src={Rect6} className="rectangle rectangle3" alt="" ref={rectRef6} />
                        <div className="gallery-button-wrapper">
                            <div className="gallery-icon-container">
                                <button className='button-wrapper'>
                                    <img src={GalleryBtn} className="gallery-btn" alt="" />
                                </button>
                                <div className="left-pointer-wrapper">
                                    <div className="gallery-label">
                                        <p>ALLOW A.I.</p>
                                        <p>TO ACCESS GALLERY</p>
                                    </div>
                                    <img src={leftStick} className="left-stick" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
             <div className="preview-wrapper">
                    <h1 className='preview-text'>
                        Preview
                    </h1>
                    <div className="preview-box"></div>

                </div>
            <Link to="/login"
                type="button"
                className="back-wrapper"
            >
                <img className="hero-button" src={ArrowLeft} alt="" />
                <span className='back-text'>Back</span>
                <div className="mobile-back-btn">
                    <img src={emptyRect} alt="" />
                </div>
            </Link>

        </div>
    )
}

export default Imaging