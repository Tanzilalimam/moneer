import dummyData from "../../../data/dummyData"
import Btn from "../../../ui/Btn"

const Infochart = function(){

    return(
        <section className="my-15 py-23 bg4">
            <div className="container">
                <div className="flex flex-col items-start gap-5">
                    <h2 className="w-133.75 text-white text-4xl font-monts font-bold leading-13">Bitcoin trades is a profitable technological tour force</h2>
                    <ul className="flex flex-col items-start gap-4">
                        {
                            dummyData.infoChart.map((item)=>{
                                return(
                                <li key={item.id} className="flex items-center gap-10">
                                <p className="w-25 text-xs text-white1 font-monts font-bold capitalize">{item.label}</p>
                                <div className="flex items-center gap-0">
                                    <span className="w-80.5 h-2 bg-orange1"></span>
                                    <span className="w-15 h-2 bg-white2"></span>
                                </div>
                                <p className="text-xs text-white1 font-monts font-bold capitalize">{item.price}</p>
                                </li>
                                )})
                        }
                    </ul>
                    <h6 className="text-white italic font-monts font-bold">Pre-Sale Started at 10 Jule. Need More Information?</h6>
                    <p className="w-133.75 text-white font-lato leading-7">Maecenas sed elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit. Fusce laoreet risus eu quam faucibus, vel ultrices purus viverras</p>
                    <Btn text='readmore'></Btn>
                </div>
            </div>
        </section>
    )
}

export default Infochart