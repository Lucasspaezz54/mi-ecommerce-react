import ProductCard from '../ProductCard/ProductCard';
import './ItemListContainer.css';

const ItemListContainer = ({ greeting }) => {
  const products = [
  {
    id: 1,
    title: "Auriculares In-Ear Monitor KZ Pro",
    price: 45900,
    category: "audio",
    stock: 12,
    description: "Monitores intrauditivos con drivers balanceados, cable desmontable y aislamiento acústico.",
    image: "https://placehold.co/400x400?text=Auriculares+In-Ear"
  },
  {
    id: 2,
    title: "Teclado Mecánico 75% Switch Brown",
    price: 89500,
    category: "perifericos",
    stock: 8,
    description: "Teclado compacto con retroiluminación blanca, teclas PBT y conexión USB-C desmontable.",
    image: "https://placehold.co/400x400?text=Teclado+Mecanico"
  },
  {
    id: 3,
    title: "Gabinete Mid-Tower Vidrio Templado",
    price: 74000,
    category: "hardware",
    stock: 5,
    description: "Gabinete ATX con panel lateral de vidrio templado, frente mesh y soporte para 6 coolers.",
    image: "https://placehold.co/400x400?text=Gabinete+Mid-Tower"
  },
  {
    id: 4,
    title: "Mouse Inalámbrico Ultraligero",
    price: 52300,
    category: "perifericos",
    stock: 15,
    description: "Sensor óptico de alta precisión de 16.000 DPI, 62g de peso y batería de 70 horas.",
    image: "https://placehold.co/400x400?text=Mouse+Ultraligero"
  },
  {
    id: 5,
    title: "Memoria RAM 16GB (2x8GB) DDR4 3200MHz",
    price: 61800,
    category: "hardware",
    stock: 20,
    description: "Kit dual channel con disipador de aluminio de bajo perfil y latencia CL16.",
    image: "https://placehold.co/400x400?text=RAM+16GB+DDR4"
  },
  {
    id: 6,
    title: "Micrófono Condensador USB Cardioide",
    price: 68900,
    category: "audio",
    stock: 7,
    description: "Ideal para streaming y llamadas en Discord, incluye trípode de escritorio y filtro antipop.",
    image: "https://placehold.co/400x400?text=Microfono+USB"
  },
  {
    id: 7,
    title: "Mousepad XL Antideslizante 90x40cm",
    price: 18500,
    category: "accesorios",
    stock: 25,
    description: "Superficie de tela microtexturada de control, bordes cosidos y base de caucho natural.",
    image: "https://placehold.co/400x400?text=Mousepad+XL"
  },
  {
    id: 8,
    title: "Soporte Articulado para Monitor",
    price: 49000,
    category: "accesorios",
    stock: 10,
    description: "Brazo hidráulico para pantallas de 17 a 32 pulgadas con gestión oculta de cables.",
    image: "https://placehold.co/400x400?text=Soporte+Monitor"
  }
];

  return (
    <section className='catalog-section'>
      <h2 className='catalog-title'>{greeting}</h2>

      <div className='product-grid'>
        {products.map((product) => {
          return (
            <ProductCard
              key={product.id}
              title={product.title}
              category={product.category}
              price={product.price}
              description={product.description}
              image={product.image}
              stock={product.stock}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ItemListContainer;