import './Home.css'
import DiamondRight from '../skinstric assets/000/Rectangle 2778.svg'
import DiamondLeft from '../skinstric assets/000/Rectangle 2779.svg'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import ArrowRight from '../skinstric assets/000/buttin-icon-shrunk-right.svg'
import Explaination from '../skinstric assets/000/explanationfont.svg'

const Home = () => {
    return (
    <main className="home-wrapper">
        <section className='hero-section'>
            <img src={DiamondLeft} className='diamond diamond-left' alt='' />
            <div className="btn-wrapper-left">
                <button className='btn hero-button'>
                <img src={ArrowLeft} alt="" />
               <span> DISCOVER A.I.</span>
                </button>
            </div>
            <div className="headline-container">
                <h1 className='headline'>
                    Sophisticated <br/> skincare
                </h1>
            </div>
            <div className="btn-wrapper-right">
                <button className='btn hero-button'>
                    <span>TAKE TEST</span>
                <img src={ArrowRight} alt="" />                
                </button>
            </div>
            <img src={DiamondRight} className='diamond diamond-right' alt='' />
             <img src={Explaination} className='explainfont' alt="" />
        </section>
    </main>
    )
}

export default Home