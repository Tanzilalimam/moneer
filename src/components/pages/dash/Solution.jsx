import dummyData from "../../../data/dummyData"
import Img from "../../../ui/Img"
import Placeholder4 from '../../../assets/img/placeholder4.png'
import Btn from "../../../ui/Btn"

const Solution = function(){

    return(
        <section className="my-20">
            <div className="flex items-center gap-20">
                <div>
                    <Img src={Placeholder4} alt='pic'></Img>
                </div>
                <div className="pr-10 flex flex-col items-start gap-10">
                    <h2 className="w-133.75 text-3xl text-black1 font-monts font-bold leading-12">Moving your Existing Solution to the Blockchain
                    </h2>
                    <div className="grid grid-cols-2 gap-8">
                        {
                            dummyData.solution.map((item)=>{
                            return(
                                <div key={item.id}>
                                <li className="mb-2 text-black1 font-monts font-bold leading-6 tracking-[.33px]">{item.label}</li>
                                <span className="text-grey3 font-lato leading-7">{item.text}</span>
                            </div>
                            )})
                        }
                    </div>
                    <ul className="flex flex-col items-start gap-4">
                        {
                            dummyData.infoChart.map((item)=>{
                            return(
                            <li key={item.id} className="flex items-center gap-8">
                            <p className="w-25 text-xs text-black1 font-monts font-bold capitalize">{item.label}</p>
                            <div className="flex items-center gap-0">
                                <span className="w-80.5 h-2 bg-orange1"></span>
                                <span className="w-15 h-2 bg-white2"></span>
                            </div>
                            <p className="text-xs text-black1 font-monts font-bold capitalize">{item.price}</p>
                            </li>
                            )})
                        }
                    </ul>
                    <p className="w-133.75 text-grey3 font-lato leading-7">Aliquam bibendum mi egestas mi tempus hendrerit vehicula pretium sem, porta suscipit erat maximum faucibus vel</p>
                    <Btn text='get presale list'></Btn>
                </div>
            </div>
        </section>
    )
}

export default Solution