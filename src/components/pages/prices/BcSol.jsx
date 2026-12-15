import dummyData from "../../../data/dummyData";
import Para from "../../../ui/Para"

const BcSol = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex flex-col items-center gap-8">
                <h2 className="text-black1 text-4xl font-monts font-bold capitalize">blockchain solutions</h2>
                <Para className='w-181.25 text-grey3 text-center' text='Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros. Aenean mattis nisl sit amet. vestibulum in erat et dapibus'></Para>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {
                    dummyData.blockChainSol.map((item)=>{
                        let Icn = item.icon;
                        return(
                        <div className="group py-10 px-8 flex flex-col justify-center items-center gap-5 border border-black/13 rounded-xl hover:bg-linear-from-top hover:bg-linear-to-b hover:from-purple2 hover:from-33% hover:via-blue3 hover:via-66% hover:to-nav1/65 hover:to-100%">
                        <Icn className="text-purple1 text-3xl font-black group-hover:text-white "/> 
                        <h3 className="w-71 text-black1 text-xl text-center font-monts font-bold leading-6.5 tracking-[.07px] group-hover:text-white">{item.title}</h3>
                        <p className="w-71 text-grey3 text-center font-lato leading-6.5 group-hover:text-white">{item.label}</p>
                        <span className="w-18.5 h-1 rounded-xs bg-linear-to-r from-purple2 from-33% via-blue3 via-66% to-nav1 to-100% group-hover:bg-none group-hover:bg-white/40"></span>
                        </div>
                        )
                    })
                }
                </div>
                </div>
            </div>
        </section>
    )
}

export default BcSol