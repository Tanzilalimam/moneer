import BreadCrumb from "../../components/common/BreadCrumb"
import Trust from "../../components/pages/about/Trust"
import Stexc from "../../components/pages/about/Stexc"
import Investcrypto from "../../components/pages/about/Investcrypto"
import Infochart from "../../components/pages/about/Infochart"
import Staffs from "../../components/pages/about/staffs"
import Partners from "../../components/pages/about/Partners"
import Signup from "../../components/layouts/signup/Signup"

const AboutIndex = function(){

    return(
        <>
        <BreadCrumb title='about us' text='about us' roottext='home'></BreadCrumb>
        <Trust></Trust>
        <Stexc></Stexc>
        <Investcrypto></Investcrypto>
        <Infochart></Infochart>
        <Staffs></Staffs>
        <Partners></Partners>
        <Signup></Signup>
        </>
    )
}

export default AboutIndex