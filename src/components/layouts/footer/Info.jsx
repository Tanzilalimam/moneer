import Img from "../../../ui/Img"
import Logo from '../../../assets/img/logo.png'
import Para from "../../../ui/Para";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Info = function(){

    return(
        <>
        <div className="flex flex-col items-start gap-4">
                        <Img src={Logo} alt='logo'></Img>
                        <Para className='w-71.25 text-white' text='Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin commodo'></Para>
                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-orange1 font-black"/>
                            <span className="text-white font-lato tracking-[.7px]">monnersupport@email.com</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaPhone className="text-orange1 font-black"/>
                            <span className="text-white font-lato tracking-[.7px]">(+1) 123-123-123</span>
                        </div>
                        <div className="flex items-start gap-4">
                            <FaLocationDot className="mt-1.5 text-orange1 font-lato font-semibold"/>
                            <span className="w-64.25 text-white tracking-[.7px]">275 Jimmy Way Copperopolis, California(CA), 95228</span>
                        </div>
                    </div>
        </>
    )
}

export default Info