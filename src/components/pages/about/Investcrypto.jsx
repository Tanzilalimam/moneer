import Img from "../../../ui/Img"
import Information from '../../../assets/img/information.png'
import Btn from "../../../ui/Btn"
import dummyData from "../../../data/dummyData"

const Investcrypto = function(){

    return(
        <section className="my-20 pl-10">
                <div className="flex justify-between items-end">
                    <div className="flex flex-col items-start gap-5">
                    <h2 className="w-134.75 text-black1 text-4xl font-monts font-bold leading-12">How to invest in crypto and ESG. Hot Companies</h2>
                    {
                        dummyData.investCrypto.map((item)=>{
                            return(
                            <div key={item.id} className="flex flex-col items-start gap-2">
                                <h3 className="text-black1 font-monts font-bold leading-6 tracking-[.33px]">- {item.title}</h3>
                                <p className="text-grey3 font-lato leading-7">{item.text}</p>
                            </div>
                            )})
                    }
                    <Btn text='read more'></Btn>
                    </div>
                    <div>
                        <Img src={Information} alt='info'></Img>
                    </div>
                </div>
        </section>
    )
}

export default Investcrypto