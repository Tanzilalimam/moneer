import { FaAngleRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const BreadCrumb = function({text, roottext, title}){

    return(
        <>
        <div className="w-full h-102 bg-linear-to-r from-nav1 from-0% to-purple1 to-100% flex justify-center items-center text-white">
            <div className="flex flex-col items-center gap-10">
            <h2 className="text-white text-4xl font-monts font-bold leading-12 uppercase">{title}</h2>
            <div className="flex items-center gap-1.5">
                <NavLink to={'/'}>
                <span className="text-white text-sm font-lato font-bold capitalize">{roottext}</span>
                </NavLink>
                <FaAngleRight className="text-white text-xs"/>
                <span className="text-grey2 twxt-sm font-lato uppercase">{text}</span>
            </div>
            </div>
        </div>
        </>
    )
}

export default BreadCrumb