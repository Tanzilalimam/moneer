import Dbanner from "../../components/pages/dash/Dbanner"
import Dfeature from "../../components/pages/dash/Dfeature"
import Solution from "../../components/pages/dash/Solution"
import Promotecrypto from "../../components/pages/dash/Promotecrypto"
import Tokenroadmap from "../../components/pages/dash/Tokenroadmap"
import Rpro from "../../components/pages/dash/Rpro"
import Dfaq from "../../components/pages/faq/FaqForm"

const DashIndex = function(){

    return(
        <>
        <Dbanner></Dbanner>
        <Dfeature></Dfeature>
        <Solution></Solution>
        <Promotecrypto></Promotecrypto>
        <Tokenroadmap></Tokenroadmap>
        <Rpro></Rpro>
        <Dfaq></Dfaq>
        </>
    )
}

export default DashIndex