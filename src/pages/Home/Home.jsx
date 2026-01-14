import { useContext, useEffect, useState } from "react";
import "./Home.css";
import { CoinContext } from "../../context/CartContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { allCrypto, currency } = useContext(CoinContext);
  const [dispCrypto, setDispCrypto] = useState([]);
  const [input, setInput] = useState("");

  const inputHandle = (e) => {
    setInput(e.target.value)
    if(e.target.value === ""){
      setDispCrypto(allCrypto);
    }
  };

  const searchHandle = async (e) => {
    e.preventDefault();
    const cryptos = await allCrypto.filter((it) => {
      return it.name.toLowerCase().includes(input.toLowerCase())
    })
    setDispCrypto(cryptos)
  };

  useEffect(() => {
    setDispCrypto(allCrypto);
  }, [allCrypto]);

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Most Versatile <br /> Crypto Marketplace
        </h1>
        <p>
          Welcome to one of the largest marketplace for cryptocurrency. Register
          to discover more about cryptos.
        </p>
        <form onSubmit={searchHandle}>
          <input
            onChange={inputHandle}
            type="text"
            list="cryptolist"
            placeholder="Search cryptos... "
            required
            value={input}
          />

          <datalist id='cryptolist'>
            {allCrypto.map((it, i) => (
              <option key={i} value={it.name} />
            ))}
          </datalist>

          <button type="submit">SEARCH</button>
        </form>
      </div>
      <div className="crypto-tab">
        <div className="tab-layout">
          <p>#</p>
          <p>Cryptos</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className="market-cap">Market Cap</p>
        </div>
        {dispCrypto.slice(0, 10).map((it, i) => (
          <Link to={`/coin/${it.id}`} className="tab-layout" key={i}>
            <p>{it.market_cap_rank}</p>
            <div>
              <img src={it.image} alt="" />
              <p>{it.name + " - " + it.symbol}</p>
            </div>
            <p>
              {currency.symbol} {it.current_price.toLocaleString()}
            </p>
            <p className={it.price_change_percentage_24h > 0 ? "green" : "red"}>
              {Math.floor(it.price_change_percentage_24h * 100) / 100}
            </p>
            <p className="market-cap">
              {currency.symbol} {it.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
