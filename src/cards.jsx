function Card() {
    return (
        <>
            <div className="cards-heading">
                <h1>Best Coffee For You</h1>
            </div>
            <div className="cards">
                <div class="block card-1">
                    <img src="images/coffee.png" alt=""/>
                   <h1>Espresso</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, magni.</p>
                </div>
                <div class="block card-2">
                    <img src="images/coffee.png" alt=""/>
                    <h1>Americano</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, magni.</p>
                </div>
                <div class="block card-3">
                    <img src="images/coffee.png" alt=""/> 
                    <h1>Cappuccino</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, magni.</p>
                </div>
            </div>
        </>
    );
}
export default Card;