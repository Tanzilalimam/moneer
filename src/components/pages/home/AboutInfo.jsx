import Img from "../../../ui/Img"
import Placeholder2 from '../../../assets/img/placeholder2.png'
import dummyData from "../../../data/dummyData"
import Btn from "../../../ui/Btn"

const AboutInfo = function(){

    return(
        <section className="my-15 relative">
            <div className="bg3"></div>
            <div className="container">
                <div className="flex justify-between items-center">
                    <Img src={Placeholder2} alt='img'></Img>                    
                    <div className="flex flex-col items-start gap-5">
                        <h2 className="text-black1 text-4xl font-monts font-bold leading-12">Enjoy The Difference</h2>
                        <p className="w-133 text-grey3 font-lato leading-7">Maecenas sed elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit vehicula pretium sem, porta suscipit erat maximum faucibus vel</p>
                        <div className="flex items-center gap-20">
                            {
                                dummyData.infoCounter.map((item)=>{
                                    return(
                                        <div key={item.id} className="flex flex-col gap-4">
                                            <h4 className="text-2xl text-orange2 font-monts font-bold tracking-.8px]">{item.title}</h4>
                                            <span className="text-black1 text-xs font-monts font-bold leading-6">{item.label}</span>
                                        </div>
                                    )})
                                }
                        </div>
                        <div>
                            <h5 className="text-black1 font-monts font-bold leading-5.75 tracking-[.53px]">- Solid variety of altcoin choices:</h5>
                            <span className="text-grey3 font-lato leading-7">Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor </span>
                        </div>
                        <div>
                            <h5 className="text-black1 font-monts font-bold leading-5.75 tracking-[.53px]">- Extremely simple user interface:</h5>
                            <p className="w-133 text-grey3 font-lato leading-7">Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit </p>
                        </div>
                        <Btn text='read more'></Btn>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutInfo