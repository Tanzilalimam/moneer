import BreadCrumb from "../../components/common/BreadCrumb"
import Serpro from "../../components/pages/services/Serpro"
import Tsrm from "../../components/pages/services/Tsrm"
import Mplan from "../../components/pages/services/Mplan"
import Lnews from "../../components/pages/services/Lnews"
import Company from "../../components/common/Company"

const ServiceIndex = function(){

    return(
        <>
        <BreadCrumb title='services' text='services' roottext='home'></BreadCrumb>        
        <Serpro></Serpro>
        <Tsrm></Tsrm>
        <Mplan></Mplan>
        <Lnews></Lnews>
        <Company></Company>
        </>
    )
}

export default ServiceIndex