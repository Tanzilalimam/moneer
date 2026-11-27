import Info from "./Info"
import FootData from "./FootData"
import News from "./News"

const Footer = function(){

    return(
        <section className="py-25 bg-linear-to-r from-purple1 from-50% to-blue1">
            <div className="container">
                <div className="flex justify-between items-center">
                  <Info></Info>  
                  <FootData></FootData>
                  <News></News>
                </div>
            </div>
        </section>
    )
}

export default Footer