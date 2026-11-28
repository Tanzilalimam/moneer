import { NavLink } from "react-router-dom"
import dummyData from "../../../data/dummyData"

const FootData = function(){

    return(
        <>
        <div className="flex flex-col items-start gap-5">
        <h4 className="text-white text-2xl font-monts font-bold tracking-[.08px] capitalize">company</h4>
        <ul className="flex flex-col items-start gap-3.5">
            {
                dummyData.footData.map((item)=>{
                    return(
                        <NavLink to={item.url}>
                            <li key={item.id} className="text-white font-lato font-semibold leading-6.25 tracking-[.7px] capitalize">- {item.label}</li>
                        </NavLink>
                    )
                })
            }
        </ul>
        </div>
        </>
    )
}

export default FootData