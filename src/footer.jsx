function Footer(){
    return(
        <>
        <div className="footer-main">
            <div className="footer-left">
                <h1>Coffee Cafe</h1>
                <p>Crafted Coffee, Cozy Vibes, Unforgettable Moments 
                    – Your Perfect Espresso Escape</p>
                    <button>Visit our YouTube Channel</button>
            </div>
            <div className="footer-right">
                <div className="footer-links">
                    <p>Footer Links</p>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Blog</li>
                </ul>
                </div>

                <div className="footer-links">
                    <p>Quick Links</p>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Blog</li>
                </ul>
                </div>

                <div className="footer-links">
                    <p>Address</p>
                    <ul>
                    <li>Noida, India</li>
                    <li>+91 1234567890</li>
                </ul> 
                <div className="footer-logo">
                    <img src="logos/facebook.png" alt=""/>
                    <img src="logos/linkedin.png" alt=""/>
                    <img src="logos/insta.png" alt=""/>
                </div>
                </div>
            </div>
        </div>
        </>
    );
}
export default Footer;