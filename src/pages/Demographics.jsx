import React from 'react'
import './Demographics.css'
import { Link } from 'react-router-dom'
import ArrowLeft from '../skinstric assets/000/buttin-icon-shrunk-left.svg'
import ArrowRight from '../skinstric assets/000/buttin-icon-shrunk-right.svg'
import emptyRect from '../skinstric assets/005/radio-button-empty.svg'
import selectedRect from '../skinstric assets/005/radio-button-selected.svg'
import navBtn from '../skinstric assets/000/rect-button-no-arrow.svg'

import { useState } from 'react'

const Demographics = () => {
    const savedResults = sessionStorage.getItem("analysisResults")

    const results = JSON.parse(savedResults);

    console.log(results);

    const [activeCategory, setActiveCategory] = useState("race")

    const [selectedResults, setSelectedResults] = useState({})

    const categoryData = results?.[activeCategory] || {}

    const sortedResults = Object.entries(categoryData)
        .sort((a, b) => b[1] - a[1])
    console.log(sortedResults)

    const getHighestResult = (category) => {
        return Object.entries(results?.[category] || {})
            .sort((a, b) => b[1] - a[1])[0]?.[0]
    }
    const selectedLabel =
        selectedResults[activeCategory] ||
        getHighestResult(activeCategory)

    const selectedConfidence = categoryData[selectedLabel] || 0

    const percentage = selectedConfidence * 100




    return (
        <div className="div">
            <div className='demographics-page-wrapper'>
                <div className="demographics-header-wrapper">
                    <h2 className='demographics-header-text'>A.I. ANALYSIS</h2>
                    <h3 className='demographics-header-title'>DEMOGRAPHICS</h3>
                    <h4 className='demographics-header-subtext'>PREDICTED RACE & AGE</h4>
                </div>

                <div className="demographics-wrapper">
                    <div className="RAS-wrapper">
                        <div className={`race-box ${activeCategory === "race" ? "active-box" : ""
                            }`}
                            onClick={() => setActiveCategory("race")}>
                            <p className="race-text">
                                {selectedResults.race || getHighestResult("race")}
                            </p>
                            <h4 className='race-header'>RACE</h4>
                        </div>
                        <div className={`age-box ${activeCategory === "age" ? "active-box" : ""
                            }`}
                            onClick={() => setActiveCategory("age")}>
                            <p className="age-text">
                                {selectedResults.age || getHighestResult("age")}
                            </p>
                            <h4 className='age-header'>AGE</h4>
                        </div>
                        <div className={`sex-box ${activeCategory === "gender" ? "active-box" : ""
                            }`}
                            onClick={() => setActiveCategory("gender")}>
                            <p className="sex-text">
                                {selectedResults.gender || getHighestResult("gender")}
                            </p>
                            <h4 className='sex-header'>SEX</h4>
                        </div>
                    </div>
                    <div className="chart-wrapper">
                        <p className="chart-text">
                            {selectedLabel}
                        </p>
                        <div className="chart">
                            <div className="circle-wrapper">
                                <svg className="confidence-circle" viewBox="0 0 400 400">
                                    <circle
                                        className="circle-background"
                                        cx="200"
                                        cy="200"
                                        r="190"
                                    />
                                    <circle
                                        className="circle-progress"
                                        cx="200"
                                        cy="200"
                                        r="190"
                                        pathLength="100"
                                        strokeDasharray="100"
                                        strokeDashoffset={100 - percentage}
                                        transform="rotate(-90 200 200)" />
                                </svg>
                                <span className="circle-percentage">
                                    {percentage.toFixed(2)}%
                                </span>
                            </div>
                            <span className="mobile-select-text">
                                If A.I. estimate is wrong, select the correct one.
                            </span>
                        </div>
                    </div>
                    <div className="percentage-wrapper">
                        <div className="percentage-inner-wrapper">

                            <div className="percentage-header">
                                <h4>{activeCategory.toUpperCase()}</h4>
                                <h4>A.I. CONFIDENCE</h4>
                            </div>
                            {sortedResults.map(([label, confidence]) => (
                                <div
                                    className={`percent-section ${selectedLabel === label ? "active-row" : ""
                                        }`}
                                    key={label}
                                    onClick={() => setSelectedResults(prev => ({
                                        ...prev,
                                        [activeCategory]: label
                                    }))}
                                >
                                    <div className="p-section-title-wrapper">
                                        <img
                                            src={selectedLabel === label ? selectedRect : emptyRect}
                                            className="small-rect"
                                            alt="" />
                                        <span className="p-section-title">
                                            {label}
                                        </span>
                                    </div>
                                    <span>
                                        {(confidence * 100).toFixed(2)}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="back-home-row">
                    <div className="back-home-button-wrapper">
                        <Link to="/analysis" className="page-direction-link">
                            <div className="analysis-back-wrapper ">
                                <img className='demographics-mobile-back-btn' src={navBtn} alt="" />
                                <img className='demographics-back-btn' src={ArrowLeft} alt="" />
                                <span className='demographics-back-text' >BACK</span>
                            </div>
                        </Link>
                        <span className='select-text'>If A.I. estimate is wrong, select the correct one.</span>
                        <Link to="/" className="page-direction-link">
                            <div className="analysis-home-wrapper">
                                <span className='demographics-home-text'>HOME</span>
                                <img className='demographics-home-btn' src={ArrowRight} alt="" />
                                <img className='demographics-mobile-home-btn' src={navBtn} alt="" />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Demographics