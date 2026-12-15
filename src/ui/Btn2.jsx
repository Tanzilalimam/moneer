
const Btn2 = function({className, text, onClick}){

    return(
        <button className={`${className} my-2 py-3.25 px-7.5 bg-linear-to-r from-blue3 from-20% to-blue2 text-grey2 hover:text-white text-sm font-monts font-semibold border border-transparent rounded-3xl capitalize cursor-pointer trans`} onClick={onClick}>{text}</button>
    )
}

export default Btn2