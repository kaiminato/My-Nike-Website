{/*
//Pass some additinal props to it
const Button = ({label, iconUrl, backgroundColor, textColor, borderColor, fullWidth}) => {
  return (
    //dynamic className then appy thoese color the regular one
    <button className={`flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none
     ${ backgroundColor 
     ? `${backgroundColor} ${textColor} ${borderColor}`
     : "bg-coral-red text-white border-coral-red"
    } rounded-full ${fullWidth && w-full}`} >
      {label}

      {iconUrl && <img src={iconUrl} alt="arrow right icon" className="ml-2 rounded-full w-5 h-5 "/>}
    </button>
  )
}

export default Button
*/}

const Button = ({
  label,
  iconUrl,
  backgroundColor,
  textColor,
  borderColor,
  fullWidth
}) => {
  const baseStyles = "flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none rounded-full transition-all duration-300 hover:opacity-90";
  const defaultStyles = "bg-coral-red text-white border-coral-red";
  const customStyles = backgroundColor ? `${backgroundColor} ${textColor} ${borderColor}` : defaultStyles;
  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${baseStyles} ${customStyles} ${widthStyle}`}
      aria-label={label}
    >
      {label}
      {iconUrl && (
        <img 
          src={iconUrl} 
          alt="Button icon" 
          className="ml-2 rounded-full w-5 h-5" 
        />
      )}
    </button>
  );
};

Button.defaultProps = {
  backgroundColor: null,
  textColor: null,
  borderColor: null,
  fullWidth: false
};

export default Button;
