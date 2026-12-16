import Contents from "./Contents"
import Sidebar from "./Sidebar"

const Blog = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="grid grid-cols-[2fr_1fr] gap-15">
                <Contents></Contents>
                <Sidebar></Sidebar>
                </div>
            </div>
        </section>
    )
}

export default Blog