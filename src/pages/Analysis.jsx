import React from 'react'
import './Analysis.css'
import { Link } from 'react-router-dom'
import Rec1 from '../skinstric assets/000/Rectangle 1.svg'
import Rec2 from '../skinstric assets/000/Rectangle 2.svg'
import Rec3 from '../skinstric assets/000/Rectangle 3.svg'

const Analysis = () => {
    return (
        <div className="div">
            <div className='page-wrapper'>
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
                                <img className="diamond2" src={Rec2} alt="" />
                            </div>
                        </div>
                        <div className="diamond-wrapper">
                            <div className="diamond-inner-wrapper">
                                <img className="diamond3" src={Rec3} alt="" />
                            </div>
                        </div>
                        <div className="grid-wrapper">
                            <div className="grid-button-wrapper-demo">
                                <Link to="/demographics">
                                    <button className='grid-button-demo'>
                                        <span className='button-text'>DEMOGRAPHICS</span>
                                    </button>
                                </Link>
                            </div>
                            <div className="grid-button-wrapper-cos">
                                <a>
                                    <button className='grid-button'>
                                        <span className='button-text'>COSMETIC CONCERNS</span>
                                    </button>
                                </a>
                            </div>
                            <div className="grid-button-wrapper-skin">
                                <a>
                                    <button className='grid-button'>
                                        <span className='button-text'>SKIN TYPE DETAILS</span>
                                    </button>
                                </a>
                            </div>
                            <div className="grid-button-wrapper-weather">
                                <a>
                                    <button className='grid-button'>
                                        <span className='button-text'>WEATHER</span>
                                    </button>
                                </a>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="back-summary-row">
                    <div className="back-summary-button-wrapper">
                        <Link to="/imaging">
                            <div>
                                <span>BACK</span>
                            </div></Link>
                        <Link to="/demographics">
                            <div className="">
                                <span>GET SUMMARY</span>
                            </div>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analysis