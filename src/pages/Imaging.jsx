import React from 'react'
import './Imaging.css'
import Rect4 from '../skinstric assets/005/Rectangle 4.svg'
import Rect5 from '../skinstric assets/005/Rectangle 5.svg'
import Rect6 from '../skinstric assets/005/Rectangle 6.svg'
import ScanBtn from '../skinstric assets/005/camera-icon.svg'
export const Imaging = () => {
    return (
        <div className='page-wrapper'>
            <div className="imaging-wrapper">
                <div className='boldtext'>TO START ANALYSIS
                </div>
            </div>
            <div className="camera-wrapper">
                <div className="Scan-wrapper">
                    <div className="scan-container">
                        <img src={Rect4}  className="rectangle" alt="" />
                        <img src={Rect5} className="rectangle" alt="" />
                        <img src={Rect6} className="rectangle" alt="" />
                    </div>
                    <div className="scan-button-wrapper">
                        <img src={ScanBtn} className="scan-btn" alt="" />

                    </div>
                </div>
                <div className="gallery-wrapper">
                    <div className="gallery-container">
                        <img src={Rect4} className="rectangle"  alt="" />
                        <img src={Rect5} className="rectangle" alt="" />
                        <img src={Rect6} className="rectangle" alt="" />
                    </div>
                </div>
                <div className="preview-wrapper">

                </div>
            </div>
        </div>
    )
}

export default Imaging