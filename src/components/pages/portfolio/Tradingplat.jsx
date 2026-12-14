import { NavLink } from "react-router-dom"
import Img from "../../../ui/Img"
import Case2 from '../../../assets/img/case2.png'
import Para from "../../../ui/Para"
import { FaLink } from "react-icons/fa6";

const Tradingplat = function(){

    return(
        <section className="py-22.5">
                <div className="flex justify-around items-center">
                    <Img className="w-full" src={Case2} alt='pic'></Img>
                    <div className="pl-20 w-full flex flex-col items-start gap-5">
                        <div className="pb-5 flex flex-col items-start gap-3 border-b border-b-black1">
                        <h2 className="text-black1 text-4xl font-monts font-bold capitalize">trading platform app</h2>
                        <span className="text-blue4 text-sm font-monts font-bold">from September 2019</span>
                        </div>
                        <div className="pb-5 flex flex-col items-start gap-5 border-b border-b-black1">
                        <h3 className="text-black1 text-2xl font-monts font-bold capitalize">goal and tasks:</h3>
                        <Para className='w-133 text-grey3' text='Donec id elementum diam. Cras enim odio, ornare in tellus non, fermentum ornare arcu. Pellentesque turpis felis, scelerisque sed enim non, ullamcorper consequat sem. Pellentesque non erat massa'></Para>
                        <h4 className="text-black1 font-monts font-bold">- Token and Wallet Creation/Development</h4>
                        <Para className='w- 133.75 text-grey3' text='Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor '></Para>
                        <h4 className="text-black1 font-monts font-bold">- Exchange Listing</h4>
                        <Para className='w- 133.75 text-grey3' text='Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit'></Para>
                        </div>
                        <div className="pb-5 flex flex-col items-start gap-5">
                        <h3 className="text-black1 text-2xl font-monts font-bold capitalize">Solutions and Results We get</h3>
                        <Para className='w-133 text-grey3' text='Donec id elementum diam. Cras enim odio, ornare in tellus non, fermentum ornare arcu. Pellentesque turpis felis, scelerisque sed enim non, ullamcorper consequat sem. Pellentesque non erat massa'></Para>
                        <NavLink to='' className='group flex items-center gap-1'>
                            <FaLink className="text-black1 group-hover:text-blue4 text-lg trans"/>
                            <span className="text-black1 group-hover:text-blue4 text-sm font-monts font-bold trans">www.websiteexchange.com</span>
                        </NavLink>
                        </div>
                    </div>
                </div>
        </section>
    )
}

export default Tradingplat