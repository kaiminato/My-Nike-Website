import { Button } from "../components";

const Subscribe = () => {
  return (
    <section id="contact-us" className="max-container flex flex-col justify-between items-center max-lg:flex-col gap-10">
      <h3 className="text-4xl leading-[68px] lg:max-w-md font-palanquin font-bold">
        Subscribe for
        <span className="text-coral-red"> Latest </span> News & Updates
      </h3>
      <div className="lg:max-w-[40%] w-full flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-full">
        <input 
          type="email" 
          placeholder="Enter your email address" 
          className="input"
          aria-label="Email address"
        />
        <div className='flex max-sm:justify-end items-center max-sm:w-full'>
          <Button label='Subscribe' fullWidth />
        </div>
      </div>
    </section>
  );
};

export default Subscribe
