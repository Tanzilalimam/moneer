import Countdown from "../home/Countdown"
import Track from '../../../assets/img/track.png'
import Img from "../../../ui/Img"

const Tsrm = function(){

    return(
        <section className="py-15 bg6">
            <div className="container">
                <div className="flex flex-col justify-center items-center gap-12">
                    <h2 className="text-white text-4xl font-monts font-bold capitalize">token sales roadmap</h2>
                    <Countdown></Countdown>
                    <Img src={Track} alt='pic'></Img>
                </div>
            </div>
        </section>
    )
}

export default Tsrm