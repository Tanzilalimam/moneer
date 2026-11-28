import { NavLink } from "react-router-dom"
import dummyData from "../../../data/dummyData"

const News = function(){

    return(
        <>
        <div className="flex flex-col items-start gap-5">
        <h4 className="text-white text-2xl font-bold tracking-[.08px] capitalize">recent news</h4>
        <ul className="flex flex-col items-start gap-4.5">
            {
                dummyData.recentNews.map((item)=>{
                    return(
                        <NavLink to={item.url} className='mb-1 pb-3 border-b border-b-white'>
                            <li key={item.id} className="text-white font-monts font-semibold leading-5.75 tracking-[.53px] capitalize"> {item.title}</li>
                            <span className="py-3.25 text-grey1 text-sm font-lato font-bold">{item.date}</span>
                        </NavLink>
                    )
                })
            }
        </ul>
        </div>
        </>

    )
}

export default News