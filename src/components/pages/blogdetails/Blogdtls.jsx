import Content from "./Content"
import Sidebar from "../blog/Sidebar"

const Blogdtls = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="grid grid-cols-[2fr_1fr] gap-10">
                    <Content></Content>
                    <Sidebar></Sidebar>
                </div>
            </div>
        </section>
    )
}

export default Blogdtls