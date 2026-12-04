import Img from "../../../ui/Img"
import Track from '../../../assets/img/track.png'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Tokenroadmap = function(){

    return(
        <section className="my-20 bg6">
            <div className="container">
                <div className="py-22 flex flex-col items-center gap-25">
                    <h2 className="text-white text-3xl font-monts font-bold capitalize">token sale roadmap</h2>
                    <Img src={Track} alt='track'></Img>
                    <div className="text-white text-xl self-end flex items-center gap-8">
                        <FaChevronLeft className="trans cursor-pointer hover:text-pink1"/>
                        <FaChevronRight className="trans cursor-pointer hover:text-pink1"/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Tokenroadmap