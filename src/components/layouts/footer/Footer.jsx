import Info from "./Info"

const Footer = function(){

    return(
        <section className="py-25 bg-linear-to-r from-purple1 from-50% to-blue1">
            <div className="container">
                <div className="flex justify-between items-center">
                  <Info></Info>  
                </div>
            </div>
        </section>
    )
}

export default Footer