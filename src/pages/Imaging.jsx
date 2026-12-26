import React from 'react'
import './Imaging.css'
import Rect4 from '../skinstric assets/005/Rectangle 4.svg'
import Rect5 from '../skinstric assets/005/Rectangle 5.svg'
import Rect6 from '../skinstric assets/005/Rectangle 6.svg'
import ScanBtn from '../skinstric assets/005/camera-icon.svg'
import GalleryBtn from '../skinstric assets/005/gallery-icon.svg'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useState, useEffect } from 'react'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import emptyRect from '../skinstric assets/000/rect-button-no-arrow.svg'
import { Link } from 'react-router-dom'
import rightStick from '../skinstric assets/005/stick-r.svg'
import leftStick from '../skinstric assets/005/stick-l.svg'
import { useNavigate } from 'react-router-dom'


export const Imaging = () => {
    const rectRef1 = useRef(null)
    const rectRef2 = useRef(null)
    const rectRef3 = useRef(null)
    const rectRef4 = useRef(null)
    const rectRef5 = useRef(null)
    const rectRef6 = useRef(null)
    const [image, setImage] = useState(null)
    const fileInputRef = useRef(null)
    const [cameraStep, setCameraStep] = useState(1)
    const videoRef = useRef(null)
    const streamRef = useRef(null)
    const requestRef = useRef(0)
    const [cameraError, setCameraError] = useState("")
    const navigate = useNavigate()


    useGSAP(() => {

        if (cameraStep > 2) return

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
    }, {
        dependencies: [cameraStep > 2],
        revertOnUpdate: true
    })

    useEffect(() => {
        return () => {
            requestRef.current++

            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => {
                    track.stop()
                })

                streamRef.current = null
            }
        }
    }, [])

    const openGallery = () => {
        fileInputRef.current.click()
    }

    const handleImageUpload = (event) => {
        const file = event.target.files[0]

        if (!file) return

        if (!file.type.startsWith("image/")) return

        const reader = new FileReader()

        reader.onload = () => {
            setImage(reader.result)
            submitImage(reader.result)
        }

        reader.readAsDataURL(file)
    }

    const openCamera = async () => {
        setCameraStep(3)
        setCameraError("")

        const requestId = ++requestRef.current

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "user"
                },
                audio: false
            })

            if (requestId !== requestRef.current) {
                stream.getTracks().forEach(track => track.stop())
                return
            }

            streamRef.current = stream

            setCameraStep(4)

        } catch (error) {
            if (requestId !== requestRef.current) return

            console.error("Unable to access camera:", error)
            setCameraError("Unable to access your camera.")
            setCameraStep(1)
        }
    }

    useEffect(() => {
        console.log("Camera step:", cameraStep)

        if (cameraStep === 4 && videoRef.current) {
            videoRef.current.srcObject = streamRef.current

            console.log("Camera stream:", streamRef.current)

            videoRef.current.play().catch(error => {
                console.error("Video playback failed:", error)
            })
        }
    }, [cameraStep])

    const stopCamera = () => {
        requestRef.current++

        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => {
                track.stop()
            })

            streamRef.current = null
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null
        }
    }

    const submitImage = async (imageData) => {
        setCameraStep(5)
        setCameraError("")

        try {
            console.log("Image type:", typeof imageData)
            console.log("Image length:", imageData?.length)
            console.log("Image prefix:", imageData?.slice(0, 30))

            const response = await fetch(
                "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        image: imageData
                    })
                }
            )

            if (!response.ok) {
                const errorData = await response.text()
                console.log("API error:", errorData)

                throw new Error("Image submission failed")
            }

            const result = await response.json()

            if (!result.data) {
                throw new Error("No analysis data received")
            }

            sessionStorage.setItem(
                "analysisResults",
                JSON.stringify(result.data)
            )

            alert("Image analyzed successfully!")

            navigate("/analysis")

        } catch (error) {
            console.error(error)
            setCameraError("Image analysis failed. Please try again.")
            setCameraStep(1)
        }
    }

    const takePicture = () => {
        const video = videoRef.current

        if (!video || !video.videoWidth || !video.videoHeight) return

        const canvas = document.createElement("canvas")

        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        const context = canvas.getContext("2d")

        if (!context) return

        context.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        )

        const capturedImage = canvas.toDataURL("image/jpeg", 0.9)

        setImage(capturedImage)

        stopCamera()

        submitImage(capturedImage)
    }
    const handleBack = () => {
        if (cameraStep !== 1) {
            stopCamera()
            setCameraStep(1)
        } else {
            navigate("/login")
        }
    }

    return (
        <div className={`imaging-page-wrapper ${cameraStep === 4 ? "camera-live" : ""
            }`}>
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageUpload}
                style={{ display: "none" }}
            />
            {cameraError && (
                <p className="error-text">
                    {cameraError}
                </p>
            )}
            {cameraStep <= 2 && (
                <>
                    <div className="imaging-wrapper">
                        <div className='boldtext'>TO START ANALYSIS

                        </div>

                    </div>
                    <div className="camera-wrapper">
                        <div className="Scan-wrapper">
                            <div className="scan-container">
                                <img src={Rect4} className="imaging-rectangle imaging-rectangle1" alt="" ref={rectRef1} />
                                <img src={Rect5} className="imaging-rectangle imaging-rectangle2" alt="" ref={rectRef2} />
                                <img src={Rect6} className="imaging-rectangle imaging-rectangle3" alt="" ref={rectRef3} />
                            </div>
                            <div className="scan-button-wrapper">
                                <div className="scan-icon-container">
                                    <button className='button-wrapper'
                                        onClick={() => setCameraStep(2)} >
                                        <img src={ScanBtn} className="scan-btn" alt="Open camera" />
                                    </button>
                                    <div className="right-pointer-wrapper">
                                        <img src={rightStick} className="right-stick" alt="" />
                                        <div className="scan-label">
                                            <p>ALLOW A.I.</p>
                                            <p>TO SCAN YOUR FACE</p>
                                        </div>
                                    </div>
                                    {cameraStep === 2 && (
                                        <div className="camera-permission">
                                            <div className="permission-text">
                                                ALLOW A.I. TO ACCESS YOUR CAMERA
                                            </div>
                                            <div className="permission-buttons">
                                                <button className="deny-btn"
                                                    onClick={() => setCameraStep(1)}>
                                                    DENY
                                                </button>
                                                <button
                                                    className="allow-btn"
                                                    onClick={openCamera}>
                                                    ALLOW
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className={`gallery-wrapper ${cameraStep === 2 ? "faded" : ""}`}>
                            <div className="gallery-container">
                                <img src={Rect4} className="imaging-rectangle imaging-rectangle1" alt="" ref={rectRef4} />
                                <img src={Rect5} className="imaging-rectangle imaging-rectangle2" alt="" ref={rectRef5} />
                                <img src={Rect6} className="imaging-rectangle imaging-rectangle3" alt="" ref={rectRef6} />
                                <div className="gallery-button-wrapper">
                                    <div className="gallery-icon-container">
                                        <button className='button-wrapper'
                                            onClick={openGallery}
                                            disabled={cameraStep === 2} >
                                            <img src={GalleryBtn} className="gallery-btn" alt="Open gallery" />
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
                </>
            )}
            {(cameraStep <= 2 || cameraStep === 5) && (
                <div className="preview-wrapper">
                    <h1 className="preview-text">Preview</h1>

                    <div className="preview-box">
                        {image && (
                            <img src={image} alt="Selected Preview" />
                        )}
                    </div>
                </div>
            )}
            {cameraStep === 3 && (
                <div className="camera-setup-wrapper">
                    <div className="setup-container">
                        <img
                            src={Rect4}
                            className='setup-rectangle setup-rect1'
                            alt=""
                        />
                        <img
                            src={Rect5}
                            className='setup-rectangle setup-rect2'
                            alt=""
                        />
                        <img
                            src={Rect6}
                            className='setup-rectangle setup-rect3'
                            alt=""
                        />
                        <img
                            src={ScanBtn}
                            className='setup-icon'
                            alt=""
                        />
                        <p className='setup-text'>
                            SETTING UP CAMERA ...
                        </p>
                    </div>
                    <div className="camera-instructions">
                        <p>TO GET BETTER RESULTS MAKE SURE TO HAVE</p>
                        <div className="instruction-list">
                            <span>◇ NEUTRAL EXPRESSION</span>
                            <span>◇ FRONTAL POSE</span>
                            <span>◇ ADEQUATE LIGHTING</span>
                        </div>
                    </div>
                </div>
            )}
            {cameraStep === 4 && (
                <div className="live-camera-wrapper">

                    <video
                        ref={videoRef}
                        className="live-camera-video"
                        autoPlay
                        playsInline
                        muted
                    />

                    <button
                        className="capture-button"
                        onClick={takePicture}
                    >
                        <span>TAKE PICTURE</span>
                        <img src={ScanBtn} alt="" />
                    </button>

                    <div className="camera-instructions">
                        <p>TO GET BETTER RESULTS MAKE SURE TO HAVE</p>
                        <div className="instruction-list">
                            <span>◇ NEUTRAL EXPRESSION</span>
                            <span>◇ FRONTAL POSE</span>
                            <span>◇ ADEQUATE LIGHTING</span>
                        </div>
                    </div>

                </div>
            )}
            {cameraStep === 5 && (
                <div className="analysis-loading-wrapper">

                    <img
                        src={Rect4}
                        className="setup-rectangle setup-rect1"
                        alt=""
                    />

                    <img
                        src={Rect5}
                        className="setup-rectangle setup-rect2"
                        alt=""
                    />

                    <img
                        src={Rect6}
                        className="setup-rectangle setup-rect3"
                        alt=""
                    />

                    <div className="analysis-loading-content">
                        <p>PREPARING YOUR ANALYSIS...</p>

                        <div className="loading-dots">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>

                </div>
            )}
            <button
                type="button"
                onClick={handleBack}
                disabled={cameraStep === 5}
                className={`imaging-back-button ${cameraStep === 4 ? "camera-back-active" : ""
                    }`}>
                <img
                    className="imaging-nav-arrow"
                    src={ArrowLeft}
                    alt=""/>
                <span className='imaging-back-text'>BACK</span>
                <img
                    className="imaging-mobile-diamond"
                    src={emptyRect}
                    alt=""/>
            </button>
        </div>
    )
}

export default Imaging