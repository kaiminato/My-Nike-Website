import { shoe8 } from "../assets/images";
import { Button } from "../components";

const SuperQuality = () => {
  return (
    <section
      id='about-us'
      className='flex justify-between items-center max-lg:flex-col gap-10 w-full max-container'
    >
      <div className='flex flex-1 flex-col'>
        <h2 className='font-palanquin capitalize text-4xl lg:max-w-lg font-bold'>
          We Deliver
          <span className='text-coral-red'> Exceptional </span>
          <span className='text-coral-red'> Quality </span> Footwear
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>
          Our premium footwear collection combines superior comfort with contemporary design. 
          Each pair is carefully crafted to enhance your daily experience, delivering 
          exceptional quality, innovative features, and refined elegance.
        </p>
        <p className='mt-6 lg:max-w-lg info-text'>
          We are committed to precision and excellence, guaranteeing your complete satisfaction.
        </p>
        <div className='mt-11'>
          <Button label='Explore Collection' />
        </div>
      </div>

      <div className='flex-1 flex justify-center items-center'>
        <img
          src={shoe8}
          alt='Premium quality shoe showcase'
          width={570}
          height={522}
          className='object-contain'
        />
      </div>
    </section>
  );
};

export default SuperQuality;
