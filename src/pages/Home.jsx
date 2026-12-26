import './Home.css'
import DiamondRight from '../skinstric assets/000/Rectangle 2778.svg'
import DiamondLeft from '../skinstric assets/000/Rectangle 2779.svg'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import ArrowRight from '../skinstric assets/000/buttin-icon-shrunk-right.svg'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import Rec1 from '../skinstric assets/000/Rectangle 1.svg'
import Rec2 from '../skinstric assets/000/Rectangle 2.svg'
import Rec3 from '../skinstric assets/000/Rectangle 3.svg'
import { Link } from 'react-router-dom'

gsap.registerPlugin(useGSAP)

const Home = () => {
    const headlineRef = useRef(null)
    const { contextSafe } = useGSAP()
    const topRef = useRef(null)
    const bottomRef = useRef(null)
    const leftPageRef = useRef(null)
    const rightPageRef = useRef(null)

    useGSAP(() => {
        gsap.from(headlineRef.current, {
            opacity: 0,
            y: 50,
            duration: 2,
            ease: "power2.out"
        })
    })


    const moveHeadline = contextSafe((distance) => {
        const difference = (topRef.current.offsetWidth - bottomRef.current.offsetWidth) / 2

        const timeline = gsap.timeline()

        timeline.to(topRef.current, {
            x: distance,
            duration: 0.7,
            ease: "power2.inOut",
            overwrite: "auto"
        }, 0)

        timeline.to(bottomRef.current, {
            x: distance + difference * Math.sign(distance),
            duration: 0.7,
            ease: "power2.inOut",
            overwrite: "auto"
        }, 0)

        timeline.to(leftPageRef.current, {
            autoAlpha: distance < 0 ? 0 : 1,
            duration: 0.7,
            ease: "power2.inOut",
            overwrite: "auto"
        }, 0)

        timeline.to(rightPageRef.current, {
            autoAlpha: distance > 0 ? 0 : 1,
            duration: 0.7,
            ease: "power2.inOut",
            overwrite: "auto"
        }, 0)
    })




    return (
        <main className="home-wrapper">
            <section className='hero-section'>
                <div className="left-page-container"
                    ref={leftPageRef}>
                    <img src={DiamondLeft} className='diamond diamond-left' alt='' />
                    <div className="btn-wrapper-left">
                        <button className='btn hero-button'
                            onMouseEnter={() => moveHeadline(200)}
                            onMouseLeave={() => moveHeadline(0)}
                        >
                            <img src={ArrowLeft} alt="" />
                            <span> DISCOVER A.I.</span>
                        </button>
                    </div>
                </div>
                <div className="headline-container" ref={headlineRef}>
                    <h1 className='headline'>
                        <span className='headline-top' ref={topRef}>Sophisticated </span>
                        <span className='headline-bottom' ref={bottomRef}>skincare</span>
                    </h1>
                </div>
                <div className="subtext-wrapper">
                    <p className="headline-subtext">Skinstric developed an A.I. that creates a highly-personalized routine tailored to what your skin needs.</p>
                </div>
                <div className="enter-btn-wrapper">
                    <Link to="/login" className="enter-btn">
                        <span className="enter-text" >ENTER EXPERIENCE</span>
                        <img src={ArrowRight} alt="" />
                    </Link>
                </div>
                <div className="right-page-container"
                    ref={rightPageRef}>
                    <div className="btn-wrapper-right">
                        <Link to="/login"
                            className='btn hero-button'
                            onMouseEnter={() => moveHeadline(-200)}
                            onMouseLeave={() => moveHeadline(0)}>
                            <span>TAKE TEST</span>
                            <img src={ArrowRight} alt="" />
                        </Link>
                    </div>
                    <img src={DiamondRight} className='diamond diamond-right' alt='' />
                </div>
                <div className="mobile-background">
                    <img className="rectangle rectangle1" src={Rec1} alt="" />
                    <img className="rectangle rectangle2" src={Rec2} alt="" />
                    <img className="rectangle rectangle3" src={Rec3} alt="" />
                </div>
            </section>
        </main>
    )
}

export default Home