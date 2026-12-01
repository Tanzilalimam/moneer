import { useState } from "react"
import dummyData from "../../../data/dummyData"
import BreadCrumb from "../../common/BreadCrumb"

const Faq = function(){
let [activeTab, setActiveTab] = useState(dummyData.faqTab[0].tabKey);

function handleActive(tabKey){
    console.log('tabkey');
    setActiveTab(tabKey);
}

    return(
        <section>
            <BreadCrumb text='faq' roottext='home'></BreadCrumb>
            <div className="container">
                <div className="py-25 flex flex-col justify-center items-center gap-8">
                    <h2 className="text-black1 text-4xl font-monts font-bold capitalize">frequently asked questions</h2>
                    <p className="w-181.25 text-grey3 text-center font-lato leading-6.5">Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros</p>
                    <div className="my-10 w-full">
                            <ul className="flex justify-evenly items-center gap-5">
                                {
                                    dummyData.faqTab.map((item)=>{
                                        return(
                                        <li key={item.id} className={`text-lg font-monts font-bold tracking-[.33px] capitalize trans cursor-pointer relative hover:text-blue4 after:absolute after:content-[''] after:w-0 after:h-0.5 after:bg-blue4 after:top-[110%] after:left-[50%] after:-translate-x-1/2 after:transition-all after:duration-300 hover:after:w-full ${activeTab===item.tabKey ? 'text-blue4 after:w-full' : 'text-grey3 '}`} onClick={() => handleActive(item.tabKey)}>{item.title}</li>
                                        )
                                    })
                                }
                            </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-10">
                        {
                            dummyData.faqTab.map((item)=>{
                                return(
                                    item.tabContent.map((item)=>{
                                        return(
                        <div className="flex flex-col items-start gap-5">
                            <h5 className="text-black1 text-lg font-monts font-bold leading-6.5 tracking-[.33px]">{item.label}</h5>
                            <p className="w-133 text-grey3 font-lato leading-7">
                                {item.text}
                            </p>
                        </div>
                                        )
                                    })
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Faq