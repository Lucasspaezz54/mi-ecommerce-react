import ProductCard from '../ProductCard/ProductCard'

const ItemList=({products, onAddToCart})=>{
 return(<div className='product-grid'>
          {products.map((item) => (
            <ProductCard
              key={item.id}
              title={item.title}
              category={item.category}
              price={item.price}
              stock={item.stock}
              description={item.description}
              image={item.image}
              onAddToCard={onAddToCart}
            />
          ))}
        </div>)
}

export default ItemList