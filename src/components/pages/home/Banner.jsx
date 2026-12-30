import Img from "../../../ui/Img"
import Countdown from "./Countdown"
import Btn from "../../../ui/Btn"
import Placeholder from '../../../assets/img/placeholder.png'

const Banner = function(){

    return(
        <section className="my-0 relative">
            <div className="w-full bannner">
            </div>
            <div className="container">
                <div className="w-full h-[110vh] flex justify-between items-start">
                    <div className="pt-25 flex flex-col items-start gap-6">
                        <span className="text-white font-monts font-bold leading-6 tracking-[.05px]">90% Cryptocurrency Transactions made faster</span>
                        <h1 className="w-140 text-white text-6xl font-monts font-bold leading-[130%] tracking-[.2px] capitalize">The finest digital currency around</h1>
                        <span className="w-133.25 text-white font-lato leading-7">Quisque tincidunt molestie erat quis viverra. Proin accumsan risus quis nunc tempor, nec blandit orci gravida. Vivamus convallis nec tortor ut sollicitudin. In in ultrices erat. Mauris sollicitudin urna sed lacinia tempor</span>
            {/* the presale counter */}
                        <Countdown></Countdown>
                        <div className="flex items-center gap-5">
                        <Btn text={'read more'}></Btn>
                        <Btn text={'get pre-sale list'}></Btn>
                        </div>
                    </div>
                    <div>
                        <Img src={Placeholder} alt='placeholder'></Img>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner