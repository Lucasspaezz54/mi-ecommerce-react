import { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({
  title,
  description,
  price,
  image,
  category = 'Accesorios',
  stock = 10,
  cantidadInicial = 1,
  favoritoInicial = false,
  onAddToCard,
}) => {
  const valorInicial = stock > 0 ? Math.min(cantidadInicial, stock) : 0;

  const [favorito, setFavorito] = useState(favoritoInicial);
  const [cantidad, setCantidad] = useState(valorInicial);
  const [agregado, setAgregado] = useState(false);

  function addToFavorite() {
    setFavorito((prev) => !prev);
  }

  function decrementar() {
    setCantidad((prev) => (prev > 1 ? prev - 1 : stock > 0 ? 1 : 0));
  }

  function incrementar() {
    setCantidad((prev) => (prev < stock ? prev + 1 : stock));
  }

  function addToCard() {
    if (stock <= 0 || cantidad <= 0) return;

    if (onAddToCard) {
      onAddToCard({ title, price, cantidad });
    }
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  }

  return (
    <article className='product-card'>
      <div className='product-header'>
        <button
          type='button'
          className='btn-favorite'
          onClick={addToFavorite}
          aria-label='Marcar como favorito'
        >
          {favorito ? '♥' : '♡'}
        </button>

        <div className='product-image-container'>
          <img src={image} alt={title} className='product-image' />
        </div>
      </div>

      <div className='product-info'>
        <span className='product-category'>{category}</span>
        <h3 className='product-title'>{title}</h3>
        <p className='product-description'>{description}</p>

        <p className='stock-info'>Stock disponible: {stock}</p>

        <div className='quantity-controls'>
          <button
            type='button'
            className='btn-qty'
            onClick={decrementar}
            disabled={stock === 0 || cantidad <= 1}
            aria-label='Restar cantidad'
          >
            -
          </button>
          <span className='quantity'>Cantidad: {cantidad}</span>
          <button
            type='button'
            className='btn-qty'
            onClick={incrementar}
            disabled={stock === 0 || cantidad >= stock}
            aria-label='Sumar cantidad'
          >
            +
          </button>
        </div>

        <div className='product-footer'>
          <span className='product-price'>${price}</span>
          <button
            type='button'
            className='btn-add-cart'
            onClick={addToCard}
            disabled={stock === 0}
          >
            {stock === 0
              ? 'Sin stock'
              : agregado
                ? 'Agregado ✓'
                : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;