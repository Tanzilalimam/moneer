import { NavLink } from "react-router-dom"
import Img from "../../../ui/Img"
import Bg8 from '../../../assets/img/bg8.png'
import Placeholder from '../../../assets/img/placeholder.png'
import Cloud from '../../../assets/img/cloud.png'
import Cloudb from '../../../assets/img/cloudb.png'
import Bitcoins from '../../../assets/img/bitcoins.png'
import Wingsm from '../../../assets/img/404sm.png'
import Wingmd from '../../../assets/img/404md.png'
import Winglg from '../../../assets/img/404lg.png'

const Error = function(){

    return(
        <>
        <section className="my-11 mx-22">
            <div className="relative h-screen w-full">
                <Img src={Bg8} alt='bg-pic' className='absolute top-0 left-0 z-0'></Img>
                <Img src={Placeholder} alt='bg-pic' className='absolute top-0 left-[15%] z-10'></Img>
                <Img src={Cloud} alt='cloud' className='absolute bottom-[5%] left-[65%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>
                <Img src={Cloudb} alt='cloud' className='absolute bottom-[15%] left-[70%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>
                <div className="flex flex-col items-center gap-1 absolute bottom-[13%] left-[65%] -translate-y-1/2 -translate-x-1/2 z-30">
                    <h2 className="text-blue2 text-[120px] font-monts font-bold">404</h2>
                    <span className="text-black1 font-monts font-bold">Sorry, Page not Found</span>
                    <NavLink to={'/'} className='my-2 py-3.25 px-7.5 bg-linear-to-r from-blue3 from-20% to-blue2 text-grey2 hover:text-white text-sm font-monts font-semibold border border-transparent rounded-3xl capitalize cursor-pointer trans hover:bg-linear-to-r hover:from-blue2 from-20% hover:to-blue3'>back to home page</NavLink>
                </div>
                <Img src={Bitcoins} alt='bitcoins' className='w-75 absolute top-[78%] left-[65%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>
                <Img src={Wingsm} alt='wingsm' className='w-30 absolute bottom-[3%] right-[9%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>
                <Img src={Wingmd} alt='wingmd' className='w-70.25 absolute top-[18%] left-[85%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>
                <Img src={Winglg} alt='winglg' className='w-83.75 absolute top-[50%] left-[12%] -translate-y-1/2 -translate-x-1/2 z-20'></Img>

            </div>
        </section>
        </>
    )
}

export default Error