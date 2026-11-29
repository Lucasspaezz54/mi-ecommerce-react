import './Navbar.css';
import Widget from '../widget/Widget';      



function Navbar(){
    return(
        <>
            <div className='navbar'>
                <div className='navbar-brand'>
                    <a href="/">
                        <h1>BUGUTU</h1>
                    </a>
                </div>
                <div className='navbar-links'>
                    <a href="">Mouses</a>
                    <a href="">Auriculares</a>
                    <a href="">Gabinetes</a>
                    <a href="">Monitores</a>
                </div>
                
                <Widget/>
            </div>
        </>
    )
}

export default Navbar;