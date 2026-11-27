
const Img = function({src, alt, className, onClick}){

    return(
        <img src={src} alt={alt} className={`${className}`} onClick={onClick} />
    )
}

export default Img