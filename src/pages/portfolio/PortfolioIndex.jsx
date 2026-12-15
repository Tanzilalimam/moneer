import BreadCrumb from "../../components/common/BreadCrumb"
import Cexch from "../../components/pages/portfolio/Cexch"
import Tradingplat from "../../components/pages/portfolio/Tradingplat"
import Rpro from "../../components/pages/dash/Rpro"
import Company from "../../components/common/Company"
import Blockchain from "../../components/pages/portfolio/Blockchain"

const PortfolioIndex = function(){

    return(
        <>
        <BreadCrumb title='our cases' text='our cases' roottext='home'></BreadCrumb>
        <Cexch></Cexch>
        <Tradingplat></Tradingplat>
        <Rpro></Rpro>
        <Blockchain></Blockchain>
        <Company></Company>
        </>
    )
}

export default PortfolioIndex