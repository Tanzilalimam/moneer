import BreadCrumb from "../../components/common/BreadCrumb"
import ServiceDtls from "../../components/pages/servicedetails/ServiceDtls";
import IEOser from "../../components/pages/servicedetails/IEOser";
import Promotecrypto from "../../components/pages/dash/Promotecrypto";
import Rapps from "../../components/pages/servicedetails/Rapps";
import Gidea from "../../components/pages/servicedetails/Gidea";
import Explore from "../../components/pages/servicedetails/Explore";

const ServiceDtlsIndex = function(){

    return(
        <>
        <BreadCrumb title='ieo on exchanges' text='service details' roottext='home'></BreadCrumb>
        <ServiceDtls></ServiceDtls>
        <IEOser></IEOser>
        <Promotecrypto></Promotecrypto>
        <Rapps></Rapps>
        <Gidea></Gidea>
        <Explore></Explore>
        </>
    )
}

export default ServiceDtlsIndex;