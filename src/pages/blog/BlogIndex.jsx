import BreadCrumb from "../../components/common/BreadCrumb"
import Blog from "../../components/pages/blog/Blog"
import Signup from "../../components/layouts/signup/Signup"

const BlogIndex = function(){

    return(
        <>
            <BreadCrumb title='blog' text='blog' roottext='home'></BreadCrumb>
            <Blog></Blog>
            <Signup></Signup>
        </>
    )
}

export default BlogIndex