import BreadCrumb from "../../components/common/BreadCrumb"
import Blogdtls from "../../components/pages/blogdetails/Blogdtls"
import Marketreporter from "../../components/pages/blogdetails/Marketreporter"

const BlogdtlsIndex = function(){

    return(
        <>
            <BreadCrumb title='The Top 6 Blue Chip Stocks for 2021' text='blog' roottext='home'></BreadCrumb>
            <Blogdtls></Blogdtls>
            <Marketreporter></Marketreporter>
        </>
    )
}

export default BlogdtlsIndex