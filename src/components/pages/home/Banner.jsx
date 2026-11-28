import Img from "../../../ui/Img"
import Bg from '../../../assets/img/bg.png'
import Bg2 from '../../../assets/img/bg2.png'
import Countdown from "./Countdown"
import Btn from "../../../ui/Btn"

const Banner = function(){

    return(
        <section className="my-0">
            <div className="mb-10 relative min-h-screen">
            <Img src={Bg} alt='bg1' className='absolute z-20'></Img>
            <Img src={Bg2} alt='bg2' className='absolute z-10'></Img>
            </div>
            <div className="container">
                <div className="py-25 w-full flex justify-between items-center absolute top-25 left-55 z-30">
                    <div className="flex flex-col items-start gap-5.75">
                        <span className="text-white font-monts font-bold leading-6 tracking-[.05px]">90% Cryptocurrency Transactions made faster</span>
                        <h1 className="w-138.25 text-white text-6xl font-bold leading-[130%] tracking-[.2px]">The finest digital currency around</h1>
                        <span className="w-133.25 text-white font-lato leading-7">Quisque tincidunt molestie erat quis viverra. Proin accumsan risus quis nunc tempor, nec blandit orci gravida. Vivamus convallis nec tortor ut sollicitudin. In in ultrices erat. Mauris sollicitudin urna sed lacinia tempor</span>
                        <Countdown></Countdown>
                        <div className="flex items-center gap-5">
                        <Btn text={'read more'}></Btn>   
                        <Btn text={'get started'}></Btn>   
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner