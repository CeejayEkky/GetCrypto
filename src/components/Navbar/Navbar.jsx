import { useContext } from 'react'
import './Navbar.css'
import arrow from '../../assets/arrow_icon.png'
import { CoinContext } from '../../context/CartContext'
import { Link } from 'react-router-dom'

const Navbar = () => {

    const {setCurrency} = useContext(CoinContext)
    const currHandler = (e) => {
        switch (e.target.value) {
            case "usd": {
                setCurrency({name: "usd", symbol: "$"})
                break;
            }
            case "ngn": {
                setCurrency({name: "ngn", symbol: "₦"})
                break;
            }
            case "eur": {
                setCurrency({name: "eur", symbol: "€"})
                break;
            }
            case "inr": {
                setCurrency({name: "inr", symbol: "₹"})
                break;
            }
        
            default: {
                setCurrency({name: "usd", symbol: "$"})
                break;
            }
        }
    }

  return (
    <div className='navbar'>
        <Link to={'/'}>
            <h1 className='logo'>▶*◀ &nbsp; GetCrypto</h1>
        </Link>
        <ul>
            <Link to={'/'}><li>Home</li></Link>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>

        <div className="n-right">
            <select onChange={currHandler}>
                <option value="usd">USD</option>
                <option value="ngn">NGN</option>
                <option value="eur">EUR</option>
                <option value="inr">INR</option>
            </select>
            <button>Sign Up <img src={arrow} alt="" /></button>
        </div>
    </div>
  )
}

export default Navbar