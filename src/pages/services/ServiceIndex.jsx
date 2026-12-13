import BreadCrumb from "../../components/common/BreadCrumb"
import Serpro from "../../components/pages/services/Serpro"
import Tsrm from "../../components/pages/services/Tsrm"

const ServiceIndex = function(){

    return(
        <>
        <BreadCrumb text='services' roottext='home'></BreadCrumb>        
        <Serpro></Serpro>
        <Tsrm></Tsrm>
        </>
    )
}

export default ServiceIndex