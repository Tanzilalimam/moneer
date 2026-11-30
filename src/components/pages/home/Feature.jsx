import { FaCoins } from "react-icons/fa";

const Feature = function(){

    return(
        <section className="my-23">
            <div className="container">
                <div className="flex flex-col justify-center items-center gap-7.5">
                <h2 className="text-black1 text-4xl font-monts font-bold">Digital currency is our expertise</h2>
                <p className="w-181.25 text-grey3 text-center font-lato leading-6.5">Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros</p>
                <div className="flex items-start gap-7.5">
                    <div className="group py-10 px-8 flex flex-col justify-center items-center gap-5 border border-black/13 rounded-xl hover:bg-linear-from-top hover:bg-linear-to-b hover:from-purple2 hover:from-33% hover:via-blue3 hover:via-66% hover:to-nav1/65 hover:to-100%">
                       <FaCoins className="text-purple1 text-3xl font-black group-hover:text-white "/> 
                       <h3 className="w-71 text-black1 text-xl text-center font-monts font-bold leading-6.5 tracking-[.07px] group-hover:text-white">Converts well, receive more</h3>
                       <p className="w-71 text-grey3 text-center font-lato leading-6.5 group-hover:text-white">Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend</p>
                       <span className="w-18.5 h-1 rounded-xs bg-linear-to-r from-purple2 from-33% via-blue3 via-66% to-nav1 to-100% group-hover:bg-white"></span>
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}

export default Feature