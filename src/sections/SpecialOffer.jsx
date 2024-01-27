import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";
import { Button } from "../components";

const SpecialOffer = () => {
  return (
    <section className="flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container"> 
      <div>
        <img src={offer} width={773} height={687} alt="Special offer promotion" className="object-contain w-full" />
      </div>
      <div className='flex flex-1 flex-col'>
        <h2 className='font-palanquin capitalize text-4xl lg:max-w-lg font-bold'>
          <span className='text-coral-red'> Exclusive </span> Deal
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>
          Begin an extraordinary shopping adventure with our exceptional offers. 
          Featuring premium collections and remarkable discounts, we provide 
          unmatched value that distinguishes us from the rest.
        </p>
        <p className='mt-6 lg:max-w-lg info-text'>
          Discover endless opportunities tailored to meet your individual needs, 
          exceeding even the highest expectations. Your experience with us will 
          be truly remarkable.
        </p>
        <div className='mt-11 flex flex-wrap gap-4'>
          <Button label='Shop now' iconUrl={arrowRight} />
          <Button 
            label='Discover More' 
            backgroundColor="bg-white" 
            borderColor="border-slate-gray" 
            textColor="text-slate-gray"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer
