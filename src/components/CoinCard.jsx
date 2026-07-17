function CoinCard({ name, image, price }) {
  return (
    <div className="coin-card">
      <div className="coin-img-container">
        <img src={image} alt={`${name} logo`} loading="lazy" />
      </div>
      <h2>{name}</h2>
      <p className="coin-price">
        {price !== undefined && price !== null 
          ? `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
          : '—'}
      </p>
    </div>
  );
}

export default CoinCard;