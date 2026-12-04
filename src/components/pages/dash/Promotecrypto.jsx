import dummyData from "../../../data/dummyData"
import Img from "../../../ui/Img"
import Elements from '../../../assets/img/elements.png'

const Promotecrypto = function(){

    return(
        <section className="my-15 bg5">
            <div className="px-10 flex justify-between items-center">
                <div className="flex flex-col items-start gap-10">
                    <h2 className="text-black1 text-3xl font-monts font-bold leading-12">Promote your Cryptocurrency</h2>
                {
                    dummyData.promoteCrypto.map((item)=>{
                        return(
                        <div key={item.id} className="flex items-start gap-4">
                            <div className="w-20 h-20 bg-white flex justify-center items-center rounded-full">
                            <Img src={item.img} alt='pic'></Img>
                            </div>
                            <div className="flex flex-col items-start gap-4">
                                <h3 className="w-105.5 text-black1 fotn-monts font-bold leading-6 tracking-[.33px]">{item.title}</h3>
                                <p className="w-105.5 text-grey-3 font-lato leading-7">{item.text}</p>
                            </div>
                        </div>
                        )
                    })
                }
                </div>
                <div className="">
                    <Img src={Elements} alt='elem'></Img>
                </div>
            </div>
        </section>
    )
}

export default Promotecrypto