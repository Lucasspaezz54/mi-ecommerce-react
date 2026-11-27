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
                    <a href="">Bugutu1</a>
                    <a href="">Tengo miedo</a>
                    <a href="">mrpopo</a>
                    <a href="">Messi</a>
                </div>
                
                <Widget/>
            </div>
        </>
    )
}

export default Navbar;