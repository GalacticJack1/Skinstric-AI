import React from 'react'
import './Login.css'
import Rec1 from '../skinstric assets/000/Rectangle 1.svg'
import Rec2 from '../skinstric assets/000/Rectangle 2.svg'
import Rec3 from '../skinstric assets/000/Rectangle 3.svg'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import ArrowRight from '../skinstric assets/000/buttin-icon-shrunk-right.svg'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useState } from 'react'
import emptyRect from '../skinstric assets/000/rect-button-no-arrow.svg'
import { Link, useNavigate } from 'react-router-dom'


export const Login = () => {
    const rectRef1 = useRef(null)
    const rectRef2 = useRef(null)
    const rectRef3 = useRef(null)
    const [step, setStep] = useState(1)
    const [name, setName] = useState("")
    const [city, setCity] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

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
    })

    const submitUserData = async () => {
        const response = await fetch(
            "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseOne",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    location: city.trim()
                })
            }
        )
        if (!response.ok) {
            throw new Error("Submission failed")
        }
        const data = await response.json()
        console.log(data)

    }

    const isValidInput = (value) => {
        return /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(value.trim())
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError("")

        if (step === 1) {
            if (!isValidInput(name)) {
                setError("Please enter your name.")
                return
            }
            setStep(2)
        }
        else if (step === 2) {
            if (!isValidInput(city)) {
                setError("Please enter your city")
                return
            }
            setStep(3)

            try {
                await submitUserData()

                localStorage.setItem("name", name.trim())
                localStorage.setItem("location", city.trim())

                setStep(4)
            }
            catch (error) {
                console.error(error)
                setError("Submission failed. Please try again.")
                setStep(2)
            }
        }
    }

    const handleBack = () => {
        setError("")

        if (step === 1) {
            navigate("/")
        }
        else if (step === 2) {
            setStep(1)
        }
        else if (step === 4) {
            setStep(2)
        }
    }


    return (
        <div className='login-page-wrapper'>
            <div className="login-wrapper">
                <div className='boldtext'>TO START ANALYSIS</div>
            </div>
            <div className="input-wrapper">
                {(step === 1 || step === 2) && (
                    <div className="input-label-wrapper">
                        <p className="bg-text">CLICK TO TYPE</p>
                        {error && (
                            <p className="error-text">{error}</p>
                        )}
                    </div>

                )}


                {step === 1 && (
                    <form onSubmit={handleSubmit} noValidate>
                        <div></div>
                        <input className="login-input"
                            type="text"
                            placeholder='Introduce Yourself'
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                        />
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handleSubmit} noValidate>
                        <div></div>
                        <input className="login-input"
                            type="text"
                            placeholder='your city name'
                            value={city}
                            onChange={(event) => setCity(event.target.value)}
                            required
                        />
                    </form>
                )}

                {step === 3 && (
                    <div className="processing-wrapper">
                        <p className="processing-text">
                            Processing submission
                        </p>
                        <div className="loading-dots">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="backing-wrapper">
                        <div className="thank-you-wrapper">
                            <p className="thank-you-text">
                                Thank You!
                            </p>
                            <p className="proceed-text">
                                Proceed for the next step
                            </p>
                        </div>
                    </div>
                )}

                <img className="login-rectangle1 login-rectangle" src={Rec1} alt="" ref={rectRef1} />
                <img className="login-rectangle2 login-rectangle" src={Rec2} alt="" ref={rectRef2} />
                <img className="login-rectangle3 login-rectangle" src={Rec3} alt="" ref={rectRef3} />
            </div>
            <div className="login-navigation">

                <button
                    type="button"
                    className="login-back-button"
                    onClick={handleBack}
                    disabled={step === 3}>
                    <img
                        className="login-nav-arrow"
                        src={ArrowLeft}
                        alt=""/>
                    <span>BACK</span>
                    <img
                        className="login-mobile-diamond"
                        src={emptyRect}
                        alt=""/>
                </button>
                {step === 4 && (
                    <Link
                        to="/imaging"
                        className="login-proceed-button"                    >
                        <span>PROCEED</span>

                        <img
                            className="login-nav-arrow"
                            src={ArrowRight}
                            alt=""/>
                        <img
                            className="login-mobile-diamond"
                            src={emptyRect}
                            alt=""/>
                    </Link>
                )}
            </div>
        </div>

    )
}

export default Login