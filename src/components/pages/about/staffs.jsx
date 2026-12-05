import { useState } from "react"
import dummyData from "../../../data/dummyData"
import Img from "../../../ui/Img";

const Staffs = function(){
let [activeTab, setActiveTab] = useState(dummyData.stuffTab[0].tabKey);

let activeStuff = dummyData.stuffTab.find((item)=>{
    return item.tabKey === activeTab
});

    return(
        <section className="py-22.5">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                    <h2 className="text-black text-4xl font-monts font-bold capitalize">our people</h2>
                    <p className="w-181.25 text-grey3 text-center font-lato leading-7">Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id</p>
                    <div className="my-10 w-full">
                    <ul className="flex justify-evenly items-center gap-5">
                        {
                            dummyData.stuffTab.map((item)=>{
                                return(
                                <li key={item.id} className={`text-lg font-monts font-bold tracking-[.33px] capitalize trans cursor-pointer relative hover:text-blue4 after:absolute after:content-[''] after:w-0 after:h-0.5 after:bg-blue4 after:top-[110%] after:left-[50%] after:-translate-x-1/2 after:transition-all after:duration-300 hover:after:w-full ${activeTab === item.tabKey ? 'text-blue4 after:w-full' : 'text-grey3 '}`} onClick={()=> setActiveTab(item.tabKey)}>{item.title}</li>
                                )
                            })
                        }
                    </ul>
            </div>
            <div className="grid grid-cols-4 gap-8">
                {
                    activeStuff.tabContent.map((item)=>{
                        return(
                        <div className="flex flex-col items-center gap-4">
                            <Img src={item.img} alt='pic'></Img>
                            <h5 className="text-black1 text-lg font-monts font-bold leading-6.5 tracking-[.33px]">{item.uName}</h5>
                            <div className="flex items-center gap-3">
                                <p className="text-grey3 font-lato">ICO s: {item.ico_s}</p>
                                <p className="w-0.5 h-4 bg-grey3"></p>
                                <p className="text-grey3 font-lato">Rate: {item.rate}</p>
                            </div>
                        </div>
                        )
                    })
                }
            </div>
         </div>
        </div>
        </section>
    )
}

export default Staffs