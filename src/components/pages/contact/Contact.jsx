import Info from "./Info"
import Idea from "./Idea"

const Contact = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                <Info></Info>
                <Idea></Idea>
                </div>
            </div>
        </section>
    )
}

export default Contact