import dummyData from "../../../data/dummyData"
import Img from "../../../ui/Img"
import Placeholder4 from '../../../assets/img/placeholder4.png'
import Para from "../../../ui/Para"

const IEOser = function(){

    return(
        <section className="my-20">
            <div className="flex items-center gap-20">
                <div>
                    <Img src={Placeholder4} alt='pic'></Img>
                </div>
                <div className="pr-10 flex flex-col items-start gap-10">
                    <h2 className="w-133.75 text-3xl text-black1 font-monts font-bold leading-12 capitalize">Our IEO Services</h2>
                    <Para className='w-133 text-grey3' text='Maecenas sed elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit vehicula pretium sem, porta suscipit erat maximum faucibus vel'></Para>
                    <div className="flex flex-col items-start gap-5">
                        {
                            dummyData.IEOser.map((item)=>{
                            return(
                                <div key={item.id}>
                                <li className="mb-2 text-black1 font-monts font-bold leading-6 tracking-[.33px] list-none">{item.title}</li>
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

export default IEOser