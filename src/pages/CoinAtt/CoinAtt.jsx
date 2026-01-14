import { useParams } from 'react-router-dom'
import './CoinAtt.css'
import { useContext, useEffect, useState } from 'react';
import { CoinContext } from '../../context/CartContext';
import LineChart from '../../components/LineChart/LineChart';

const CoinAtt = () => {

  const {coinId} = useParams();
  const [coinDets, setCoinDets] = useState();
  const [hisData, setHisData] = useState();
  const {currency} = useContext(CoinContext)

  const fetchCoinDets = async () => {
    const opts = {
      method: "GET",
      headers: {
        accept: "application/json",
        "x-cg-demo-api-key": "CG-QSsGJgS5Jz7DqDMWpwRxEb8c",
      },
    };

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}`,
      opts
    )
      .then((response) => response.json())
      .then((response) => setCoinDets(response))
      .catch((err) => console.error(err));
  }

  const fetchHisData = async () => {
    const opts = {
      method: "GET",
      headers: {
        accept: "application/json",
        "x-cg-demo-api-key": "CG-QSsGJgS5Jz7DqDMWpwRxEb8c",
      },
    };

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`,
      opts
    )
      .then((response) => response.json())
      .then((response) => setHisData(response))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    fetchCoinDets();
    fetchHisData();
  }, [currency])

  if(coinDets && hisData){
    return (
    <div className='crypto'>
      <div className="crypto-name">
        <img src={coinDets.image.large} alt="" />
        <p><b>{coinDets.name} ({coinDets.symbol.toUpperCase()})</b></p>
      </div>
      <div className="coin-chart">
        <LineChart hisData={hisData}/>
      </div>

      <div className="crypt-info">
        <ul>
          <li>Crypto Market Rank</li>
          <li>{coinDets.market_cap_rank}</li>
        </ul>
        <ul>
          <li>Current Crtpto Price</li>
          <li>{currency.symbol} {coinDets.market_data.current_price[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>Market cap</li>
          <li>{currency.symbol} {coinDets.market_data.market_cap[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour High</li>
          <li>{currency.symbol} {coinDets.market_data.high_24h[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour Low</li>
          <li>{currency.symbol} {coinDets.market_data.low_24h[currency.name].toLocaleString()}</li>
        </ul>
      </div>
    </div>
  ) 
} else{
    return(
      <div className='loader'>
        <div className="load"></div>
      </div>
    )
  }
}

export default CoinAtt