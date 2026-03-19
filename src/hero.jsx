function Hero(){
    return(
        <>
            <div className="container">
                <div className="heading">
                    <h1>We serve the richest <span>Coffee</span> in the city</h1>
                    <button>Coffee And Code</button>
                </div>
                <div className="hero-image">
                    <div className="heycoder"><button>Hey Coder</button></div>
                    <div className="coffee"><img src="images/coffee.png" alt=""/></div>
                    <div className="bestcoffee"><button>Best Coffee</button></div>
                </div>
            </div>
        </>
    );
}
export default Hero;