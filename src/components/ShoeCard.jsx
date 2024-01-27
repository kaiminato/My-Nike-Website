const ShoeCard = ({imgUrl, changeBigShoesImage, bigShoeImage}) => {
  const isSelected = bigShoeImage === imgUrl.bigShoe;

  const handleCardClick = () => {
    if (!isSelected) {
      changeBigShoesImage(imgUrl.bigShoe);
    }
  };

  return (
    <div 
      className={`border-2 rounded-xl transition-all duration-300
        ${isSelected ? "border-coral-red shadow-lg" : "border-transparent hover:border-slate-gray"}
        cursor-pointer max-sm:flex-1
      `}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={`Select ${imgUrl.bigShoe} shoe`}
    >
      <div className="flex justify-center items-center bg-card bg-center bg-cover sm:w-40 sm:h-40 rounded-xl max-sm:p-4">
        <img 
          src={imgUrl.thumbnail} 
          alt='Shoe thumbnail' 
          width={129} 
          height={103} 
          className="object-contain" 
        />
      </div>
    </div>
  );
};

export default ShoeCard
