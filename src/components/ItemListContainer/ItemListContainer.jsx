import ItemList from '../itemList/ItemList';
import './ItemListContainer.css';
import useProduct from '../../hoocks/useProduct';

const ItemListContainer = ({ greeting, onAddToCart }) => {
 const{loading,product,error}= useProduct('https://fakestoreapi.com/products')


  if(loading){
    return(<h3>Cargando productos...</h3>)
  }
  if(error!=null){
    <h3>{error}</h3>
  }

  return (
    <section className='catalog-section'>
      <h2 className='catalog-title'>{greeting}</h2>
      <ItemList products={product} cart={onAddToCart}/>
    </section>
  );
};


export default ItemListContainer;