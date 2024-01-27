import { reviews } from "../constants";
import ReviewCard from "../components/ReviewCard";

const CustomerReviews = () => {
  return (
    <section className="max-container">
      <h3 className="font-palanquin text-center text-4xl font-bold">
        What Our
        <span className="text-coral-red"> Customers </span>
        Are Saying
      </h3>
      <p className="m-auto mt-4 max-w-lg text-center info-text">
        Read authentic testimonials from our delighted customers sharing their 
        outstanding experiences with our products and services.
      </p>

      <div className='mt-24 flex flex-1 justify-evenly items-center max-lg:flex-col gap-14'>
        {reviews.map((reviewItem, idx) => (
          <ReviewCard 
            key={idx}
            imgURL={reviewItem.imgURL}
            customerName={reviewItem.customerName}
            rating={reviewItem.rating}
            feedback={reviewItem.feedback}
          />
        ))}
      </div>  
    </section>
  );
};

export default CustomerReviews
