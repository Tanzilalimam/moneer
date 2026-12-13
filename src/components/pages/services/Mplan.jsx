import Btn from "../../../ui/Btn"
import Img from "../../../ui/Img"
import Placeholder3 from '../../../assets/img/placeholder3.png'
import dummyData from "../../../data/dummyData"

const Mplan = function(){

    return(
        <div className="my-20 pl-20">
            <div className="w-full flex justify-between items-center">
                <div className="flex flex-col items-start gap-5">
                    <h2 className="text-blue4 text-4xl font-monts font-bold leading-12 capitalize">get free marketing plan</h2>
                    {
                        dummyData.investCrypto.map((item)=>{
                            return(
                            <div key={item.id} className="flex flex-col items-start gap-2">
                                <h3 className="text-black1 font-monts font-bold leading-6 tracking-[.33px]">- {item.title}</h3>
                                <p className="w-133.75 text-grey3 font-lato leading-7">{item.text}</p>
                            </div>
                            )})
                    }
                    <Btn text='read more'></Btn>
                    </div>
                <div className="w-[55%]">
                    <Img src={Placeholder3} alt='placeholder3'></Img>
                </div>
            </div>
        </div>
    )
}

export default Mplan