import Banner from "../../components/pages/home/Banner"
import Feature from "../../components/pages/home/Feature"
import AboutInfo from "../../components/pages/home/AboutInfo"
import Infochart from "../../components/pages/home/Infochart"
import Reporterapp from "../../components/pages/home/Reporterapp"
import Faq from "../../components/pages/faq/Faq"
import Signup from "../../components/layouts/signup/Signup"

const HomeIndex = function(){
    return(
        <>
        <Banner></Banner>
        <Feature></Feature>
        <AboutInfo></AboutInfo>
        <Infochart></Infochart>
        <Reporterapp></Reporterapp>
        <Faq></Faq>
        <Signup></Signup>
        </>
    )
}

export default HomeIndex