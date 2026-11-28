
const Btn = function({className, onClick, text}){

    return(
        <button className={`${className} py-3.25 px-7.5 bg-linear-to-r from-pink1 from-20% to-orange1 text-white text-sm font-monts font-semibold border border-transparent rounded-3xl capitalize cursor-pointer`} onClick={onClick}>{text}</button>
    )
}

export default Btn