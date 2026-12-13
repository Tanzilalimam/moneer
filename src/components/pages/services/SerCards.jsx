import { NavLink } from "react-router-dom";
import dummyData from "../../../data/dummyData"
import Para from "../../../ui/Para"
import { FaLongArrowAltRight } from "react-icons/fa";
import Img from "../../../ui/Img";


const SerCards = function(){

    return(
        <>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8.5">
            {
                dummyData.services.map((item)=>{
                  return(
                    <div key={item.id} className="p-7.75 flex flex-col items-center gap-4 border border-grey3 rounded-xl">
                        <Img src={item.img} alt='pic'></Img>
                        <h4 className="w-71 text-black1 text-xl text-center font-monts font-bold tracking-tight capitalize">{item.title}</h4>
                        <Para className='w-71 text-grey3 text-center' text={item.text}></Para>
                        <NavLink to={item.url} className="group flex items-center gap-2">
                            <h5 className="text-black1 group-hover:text-blue4 text-sm font-monts font-bold tracking-tight trans capitalize">read more</h5>
                            <FaLongArrowAltRight className="text-lg text-black1 group-hover:text-blue4"/>
                        </NavLink>
                    </div>
                  )  
                })
            }
        </div>
        </>
    )
}

export default SerCards