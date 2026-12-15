import Img from "../../../ui/Img"
import Para from "../../../ui/Para"
import Btn2 from "../../../ui/Btn2"
import dummyData from "../../../data/dummyData"
import { NavLink } from "react-router-dom"

const Pricesplans = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                <h2 className="text-black1 text-4xl font-monts font-bold capitalize">price plans</h2>
                <div className="grid grid-cols-3 lg:grid-cols-3 gap-5">
                    {
                    dummyData.pricePlans.map((item)=>{
                        return(
                        <div key={item.id} className="p-7 flex flex-col items-center gap-7 border border-black1 rounded-xl trans hover:-translate-y-2.5">
                        <Img src={item.img} alt='pic' className='w-72.5 h-45 object-contain'></Img>
                        <h4 className="text-black1 text-xl font-monts font-bold tracking-tighter capitalize">{item.title}</h4>
                        <h3 className="text-blue2 text-4xl font-monts font-bold">{item.price}</h3>
                            {
                                item.offers.map((i)=>{
                                    return(
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <h5 className="text-black1 font-monts font-bold tracking-tight">{i.title}</h5>
                                        <Para className='w-68.5 text-grey3 text-center' text={i.text}></Para>
                                    </div>
                                    )})
                                }
                            <NavLink to={'/contact'}>
                            <Btn2 text='get started'></Btn2>
                            </NavLink>
                        </div>
                        )
                    })
                    }
                </div>
                <span className="w-18.5 h-1 rounded-xs bg-linear-to-r from-blue3 from-20% to-blue2 text-grey2"></span>
                <Para className='w-181.25 text-grey3 text-center' text='Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros. Aenean mattis nisl sit amet vestibulum in erat et dapibus. Morbi tortor elit, rhoncus'></Para>
                </div>
            </div>
        </section>
    )
}

export default Pricesplans