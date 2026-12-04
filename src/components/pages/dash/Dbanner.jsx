import Img from "../../../ui/Img"
import Appscr2 from '../../../assets/img/appscr2.png'
import Playbtn from '../../../assets/img/playbtn.png'
import Btn from "../../../ui/Btn"
import { NavLink } from "react-router-dom"

const Dbanner = function(){

    return(
        <section className="my-0 relative">
            <div className="w-full dbannner">
            </div>
            <div className="container">
                <div className="w-full h-[110vh] flex justify-between items-center">
                    <div className="flex flex-col items-start gap-6">
                        <span className="text-black1 font-monts font-bold leading-6 tracking-[.05px]">Convert Ideas into practical Applications</span>
                        <h1 className="w-138.25 text-blue4 text-6xl font-bold leading-[130%] tracking-[.2px]">New Digital App  for blockchain</h1>
                        <span className="w-133.25 text-black1 font-lato leading-7">Quisque tincidunt molestie erat quis viverra. Proin accumsan risus quis nunc tempor, nec blandit orci gravida. Vivamus convallis nec tortor ut sollicitudin. In in ultrices erat. Mauris sollicitudin urna sed lacinia tempor</span>
                        <div className="flex items-center gap-8">
                        <Btn text={'read more'}></Btn>
                        <NavLink to={'/www.youtube.com'} className="flex items-center gap-2">
                        <Img src={Playbtn} alt='playbtn'></Img>
                        <span className="text-black1 text-lg font-lato font-bold tracking-[.53px] capitalize">watch video</span>
                        </NavLink>
                        </div>
                    </div>
                    <div className="">
                        <Img src={Appscr2} alt='appscr2'></Img>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Dbanner