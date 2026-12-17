import './NavBar.css' 

const NavBar = () => {
    return (
    
    <div className="nav__wrapper">
        <nav className='navbar'>
            <div className="nav-left">
                <a href="/" className='logo'><span>sKINsTRIC</span></a>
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