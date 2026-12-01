import BreadCrumb from "../../components/common/BreadCrumb"
import Faq from "../../components/pages/faq/Faq"

const FaqIndex = function(){

    return(
        <>
        <BreadCrumb text='faq' roottext='home'></BreadCrumb>
        <Faq></Faq>
        </>
    )
}

export default FaqIndex