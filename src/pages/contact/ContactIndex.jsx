import BreadCrumb from "../../components/common/BreadCrumb"
import Contact from "../../components/pages/contact/Contact"
import Blockchain from "../../components/pages/portfolio/Blockchain"
import Company from "../../components/common/Company"

const ContactIndex = function(){

    return(
        <>
        <BreadCrumb title='contact' text='contact' roottext='home'></BreadCrumb>
        <Contact></Contact>
        <Blockchain></Blockchain>
        <Company></Company>
        </>
    )
}

export default ContactIndex