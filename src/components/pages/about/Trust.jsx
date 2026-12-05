import Img from "../../../ui/Img"
import dummyData from "../../../data/dummyData";

const Trust = function(){

    return(
        <section className="my-22.5">
            <div className="container">
                <div className="flex flex-col items-center gap-8">
                    <h2 className="text-black1 text-4xl font-monts font-bold">Why do Investors Trust Us</h2>
                    <p className="w-181.25 text-grey3 text-center font-lato leading-7">Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros</p>
                    <div className="grid grid-cols-4 gap-12">
                        {
                            dummyData.trust.map((item)=>{
                                return(
                        <div key={item.id} className="flex flex-col items-center gap-3">
                            <Img src={item.img} alt='pic'></Img>
                            <h3 className="text-black1 text-xl font-monts font-bold tracking-[.07px]">{item.title}</h3>
                            <p className="w-60 text-grey3 text-center font-lato leading-6.4">{item.text}</p>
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

export default Trust