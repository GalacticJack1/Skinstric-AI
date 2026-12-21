import { Link } from 'react-router-dom'
import './NavBar.css' 

const NavBar = () => {
    return (
    
    <div className="nav__wrapper">
        <nav className='navbar'>
            <div className="nav-left">
                <Link to="/" className='logo'><span>sKINsTRIC</span>
                </Link>
                <span className='grey'>[ INTRO ]</span>
            </div>
            <div className="nav-right"> 
                <button className='code-btn'>ENTER CODE</button>    
            </div>        
        </nav>        
    </div>   
    )
}

export default NavBar