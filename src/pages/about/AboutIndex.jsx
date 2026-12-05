import BreadCrumb from "../../components/common/BreadCrumb"
import Trust from "../../components/pages/about/Trust"
import Stexc from "../../components/pages/about/Stexc"

const AboutIndex = function(){

    return(
        <>
        <BreadCrumb text='about us' roottext='home'></BreadCrumb>
        <Trust></Trust>
        <Stexc></Stexc>
        </>
    )
}

export default AboutIndex