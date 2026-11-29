import cartIcon from '../../assets/shopping_cart_market_place_store_ecommerce_icon_196969.png';
import './Widget.css';

const Widget = ({ count = 5, onClick }) => {
  return (
    <div className='widget'>
      <button
        type='button'
        className='widget-button'
        onClick={onClick}
        aria-label={`Ver carrito (${count} productos)`}
      >
        <img
          src={cartIcon}
          alt='Carrito de compras'
          className='imagecart'
        />
        <span className='badge'>{count}</span>
      </button>
    </div>
  );
};

export default Widget;