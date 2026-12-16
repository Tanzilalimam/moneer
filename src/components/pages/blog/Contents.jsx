import { NavLink } from "react-router-dom";
import Para from "../../../ui/Para"
import Img from "../../../ui/Img"
import Cardimg from '../../../assets/img/cardimg.png'
import { FaLongArrowAltRight } from "react-icons/fa";

const Contents = function(){

    return(
        <>
        <div className="flex flex-col items-end gap-8">
            {
                [0,1,2,4].map((item)=>{
                    return(
                    <div key={item.id} className="flex flex-col items-start gap-3">
                        <Img src={Cardimg} alt='pic' className={`w-175 h-100 object-cover`}></Img>
                        <div className="flex items-center gap-7">
                            <div className="flex items-center gap-1">
                                <Para className='text-grey3 text-sm font-bold capitalize' text='by: '></Para>
                                <Para className='text-blue4 text-sm font-bold capitalize' text={'author'}></Para>
                            </div>
                            <div className="flex items-center gap-1">
                                <Para className='text-grey3 text-sm font-bold capitalize' text='published on: '></Para>
                                <Para className='text-blue4 text-sm font-bold capitalize' text={'date'}></Para>
                            </div>
                        </div>
                        <h4 className="w-170 text-black1 text-3xl font-monts font-bold leading6 tracking-tighter">CCIV Stock: The EV News That Has Churchill Capital Gaining Today</h4>
                        <Para className='w-170 text-grey3 font-bold leading-7' text='Aliquam a ultrices massa, in ornare velit. Nam posuere auctor leo, ac feugiat sem. Proin efficitur, sapien nec cursus gravida, massa dui elementum mi, vitae lacinia tortor urna vel eros. Maecenas ornare mi ut facilisis lacinia'></Para>
                        <NavLink to={item.url} className="group flex items-center gap-2">
                            <h5 className="text-black1 group-hover:text-blue4 text-sm font-monts font-bold tracking-tight trans capitalize">read more</h5>
                            <FaLongArrowAltRight className="text-lg text-black1 group-hover:text-blue4"/>
                        </NavLink>
                    </div>
                    )
                })
            }
        </div>
        </>
    )
}

export default Contents