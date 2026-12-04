import dummyData from "../../../data/dummyData"
import Img from "../../../ui/Img"
import Placeholder4 from '../../../assets/img/placeholder4.png'

const Solution = function(){

    return(
        <section className="my-10">
            <div className="flex items-center gap-20">
                <div>
                    <Img src={Placeholder4} alt='pic'></Img>
                </div>
                <div className="flex flex-col items-start gap-10">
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
                </div>
            </div>
        </section>
    )
}

export default Solution