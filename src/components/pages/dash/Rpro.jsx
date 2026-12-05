import dummyData from "../../../data/dummyData";
import Img from "../../../ui/Img";

const Rpro = function(){

    return(
        <section className="my-23">
            <div className="container">
                <div className="flex flex-col justify-center items-center gap-10">
                <h2 className="text-black1 text-4xl font-monts font-bold">Recent Projects</h2>
                <p className="w-181.25 text-grey3 text-center font-lato leading-6.5">Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper</p>
                <div className="flex items-start gap-7.5">
                    {
                        dummyData.rPro.map((item)=>{
                            return(
                            <div className="flex flex-col items-start gap-3 rounded-xl trans hover:-translate-y-2.5">
                            <Img src={item.img}></Img>
                            <p className="text-grey3 font-lato leading-7">{item.cat}</p>
                            <h3 className="w-86.5 text-black1 text-lg font-monts font-bold leading-7">{item.text}</h3>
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

export default Rpro