import React from 'react'
import './Analysis.css'
import { Link } from 'react-router-dom'
import Rec1 from '../skinstric assets/000/Rectangle 1.svg'
import Rec2 from '../skinstric assets/000/Rectangle 2.svg'
import Rec3 from '../skinstric assets/000/Rectangle 3.svg'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import ArrowRight from '../skinstric assets/000/buttin-icon-shrunk-right.svg'
import emptyRect from '../skinstric assets/000/rect-button-no-arrow.svg'

const Analysis = () => {
    return (
        <div className="div">
            <div className='analysis-page-wrapper'>
                <div className="header-wrapper">
                    <h1 className='header-text'>A.I. ANALYSIS</h1>
                    <p className='header-subtext'>A.I. HAS ESTIMATED THE FOLLOWING. <br />
                        FIX THE ESTIMATED INFORMATION IF NEEDED.
                    </p>
                </div>
                <div className="analysis-wrapper">
                    <div className="analysis-inner-wrapper">
                        <div className="diamond-wrapper">
                            <div className="diamond-inner-wrapper">
                                <img className="diamond1" src={Rec1} alt="" />
                            </div>
                        </div>
                        <div className="diamond-wrapper">
                            <div className="diamond-inner-wrapper">
                                <img className="diamond2" src={Rec1} alt="" />
                            </div>
                        </div>
                        <div className="diamond-wrapper">
                            <div className="diamond-inner-wrapper">
                                <img className="diamond3" src={Rec1} alt="" />
                            </div>
                        </div>
                        <div className="grid-wrapper">
                            <div className="grid-button-wrapper-demo">
                                <Link to="/demographics" className='grid-button-demo'>                                    
                                        <span className='button-text'>DEMOGRAPHICS</span>                                    
                                </Link>
                            </div>
                            <div className="grid-button-wrapper-cos">                                
                                    <button className='grid-button'>
                                        <span className='button-text'>COSMETIC CONCERNS</span>
                                    </button>                               
                            </div>
                            <div className="grid-button-wrapper-skin">                                
                                    <button className='grid-button'>
                                        <span className='skin-button-text'>SKIN TYPE DETAILS</span>
                                    </button>                                
                            </div>
                            <div className="grid-button-wrapper-weather">                                
                                    <button className='grid-button'>
                                        <span className='button-text'>WEATHER</span>
                                    </button>                                
                            </div>

                        </div>
                    </div>
                </div>
                <div className="back-summary-row">
                    <div className="back-summary-button-wrapper">
                        <Link to="/imaging" className="page-direction-link">
                            <div className="analysis-back-wrapper ">
                                <img src={ArrowLeft} className='backbutton' alt="" />
                                <img src={emptyRect} className='mobile-button-left' alt="" />
                                <span className='back-text'>BACK</span>
                            </div></Link>
                        <Link to="/demographics" className="page-direction-link">
                            <div className="analysis-summary-wrapper">
                                <span className='summary-text'>GET SUMMARY</span>
                                <img src={ArrowRight} className='summarybutton' alt="" />
                                <img src={emptyRect} className='mobile-button-right' alt="" />
                                <span className='mobile-summary-text'>SUM</span>
                            </div>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analysis