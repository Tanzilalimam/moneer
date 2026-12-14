import Para from "../../../ui/Para";
import dummyData from "../../../data/dummyData";

const Explore = function(){

    return(
        <section className="py-20 bg-white4/55">
            <div className="container">
                <h2 className="text-black1 text-3xl font-monts font-bold capitalize">explore related services:</h2>
                <div className="my-10 grid grid-cols-1 lg:grid-cols-4 gap-3">
                    {
                        dummyData.explore.map((item)=>{
                            let Chevright = item.icon;
                        return(
                            <div key={item.id} className="flex flex-col items-start gap-4">
                            <div className="flex items-center gap-0.5">
                                <Chevright className="text-blue4 text-lg"/>
                                <h6 className="w-56.75 text-blue4 font-bold font-lato leading-6.25 tracking-tight">{item.title}</h6>
                            </div>
                            <Para className='w-56.75 text-grey3' text={item.text}></Para>
                    </div>
                    ) })
                    }
                    
                </div>
            </div>
        </section>
    )
}

export default Explore