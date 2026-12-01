import { NavLink } from "react-router-dom"
import Img from "../../ui/Img"
import Logo from '../../assets/img/logo.png'
import dummyData from "../../data/dummyData"

const Nav = function(){

    return(
        <>
        <section className="py-3.5 bg-nav1">
            <div className="container">
                <div className="flex justify-between items-center">
                    <NavLink to={'/'}>
                        <Img src={Logo} alt='logo'></Img>
                    </NavLink>
                    <ul className="flex items-center gap-13.5">
                    {
                        dummyData.navData.map((item)=>{
                            return(
                            <NavLink to={item.url} className={'group'}>
                                <li key={item.id} className="text-white font-lato font-bold capitalize cursor-pointer trans group-hover:text-orange1">{item.label}</li>
                                <div className="mt-1.75 bg-linear-to-r from-pink1 from-30% to-orange1 h-0.5 w-0 rounded-sm trans group-hover:w-full"></div>
                            </NavLink>
                            )
                        })
                    }
                    </ul>
                </div>
            </div>
        </section>
        </>
    )
}

export default Nav