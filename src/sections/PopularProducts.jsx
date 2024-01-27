import { products } from "../constants";
import { PopularProductsCard } from "../components";

const PopularProducts = () => {
  return (
    <section id="products" className="max-container max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="text-4xl font-palanquin font-bold">
          Our <span className="text-coral-red">Featured</span> Products
        </h2>
        <p className="lg:max-w-lg mt-2 font-montserrat text-slate-gray">
          Experience exceptional craftsmanship and contemporary style with our most popular selections. 
          Uncover a perfect blend of comfort, innovative design, and outstanding value.
        </p>
      </div>

      <div className="mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-4 gap-14">
        {products.map((item) => (
          <PopularProductsCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
};

export default PopularProducts
