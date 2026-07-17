import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import CoinCard from "../components/CoinCard";

import { fetchCoins } from "../services/api";

function Dashboard() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    async function loadCoins() {
      const data = await fetchCoins();
      setCoins(data);
    }

    loadCoins();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Live Asset Prices</h2>

        <div className="grid">
          {coins.map((coin) => (
            <CoinCard
              key={coin.id}
              name={coin.name}
              image={coin.image}
              price={coin.current_price}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;