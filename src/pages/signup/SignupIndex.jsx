import Signup from "../../components/layouts/signup/Signup"
import BreadCrumb from "../../components/common/BreadCrumb"

const SignupIndex = function(){

    return(
        <>
        <BreadCrumb text='sign up' roottext='home'></BreadCrumb>
        <Signup></Signup>
        </>
    )
}

export default SignupIndex