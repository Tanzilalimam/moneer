import BreadCrumb from "../../components/common/BreadCrumb"
import BcSol from "../../components/pages/prices/BcSol"
import Mplan from "../../components/pages/services/Mplan"
import Pricesplans from "../../components/pages/prices/Pricesplans"
import Feedback from "../../components/pages/prices/Feedback"

const PriceIndex = function(){

    return(
        <>
        <BreadCrumb title='prices and solutions' text='prices' roottext='home'></BreadCrumb>
        <BcSol></BcSol>
        <Mplan></Mplan>
        <Pricesplans></Pricesplans>
        <Feedback></Feedback>
        </>
    )
}

export default PriceIndex