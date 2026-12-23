import dummyData from "../../../data/dummyData"
import Para from "../../../ui/Para";

const Info = function(){

    return(
        <>
        <div className="flex items-center gap-9">
            {
                dummyData.contacts.map((item)=>{
                    let Icn = item.icon;
                    return(
                        <div key={item.id} className="flex flex-col items-center gap-2">
                        <div className="w-20 h-20 bg-black1/20 flex justify-center items-center rounded-full">
                            <Icn className='text-black1 hover:text-cyan1 text-3xl font-black trans'></Icn>
                        </div>
                        <h5 className="text-black1 font-bold font-monts capitalize">{item.label}</h5>
                        <Para className={`w-60 text-center`} text={item.infos1}></Para>
                        <Para text={item.infos2} className={`w-60 text-center`}></Para>
                        </div>
                    )
                })
            }
        </div>
        </>
    )
}

export default Info