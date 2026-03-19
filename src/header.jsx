function Header(){
    return(
        <>
        <div className="navbar">
            <div className="logo">
                <div className="image">
                    <img src="images/logo.png" alt=""/>
                </div>
                <div className="text">
                    <p>Coffee Cafe</p>
                </div>
            </div>
            <div className="home">
            <div className="services">
                <ul>
                    <li>Home</li>
                    <li>Services</li>
                    <li>About</li>
                </ul>
            </div>
            <div className="button">
                <button>Order ☕</button>
            </div>
            </div>
        </div>
        </>
    );
}
export default Header;