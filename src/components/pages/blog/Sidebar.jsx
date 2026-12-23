import Img from "../../../ui/Img"
import Cardimg from '../../../assets/img/cardimg.png'
import Placeholder from '../../../assets/img/placeholder.png'
import Para from "../../../ui/Para"
import Minicounter from "../../common/Minicounter"
import Btn from "../../../ui/Btn.jsx"

const Sidebar = function(){

    return(
        <>
        <div className="flex flex-col items-start gap-8">
            <input type="text" name="srch" id="srch" className="py-3 px-5 w-full border border-grey2/75 rounded-xl outline-0" placeholder="search for..." />
            <h4 className="text-black1 text-xl font-monts font-bold capitalize">recent posts:</h4>
            <div className="flex flex-col items-start gap-5">
                {
                    [0,1,2,3].map((i)=>{
                        return(
                        <div key={i} className="flex items-start gap-5">
                            <Img src={Cardimg} alt='pic' className={`w-26.5 h-21.75 object-cover`}></Img>
                            <div className="flex flex-col items-start gap-1">
                                <h5 className="w-55 text-black1 font-monts font-bold leading-6 tracking-tight">Coinbase Dogecoin Sweepstakes: What to Know About the $1.2M DOGE Giveaway</h5>
                                <div className="flex items-center gap-1.5">
                                <Para className='text-grey3 text-sm text-center' text='Published on:'></Para>
                                <span className="text-black1 text-sm font-lato font-bold">June 8, 2021</span>
                                </div>
                            </div>
                        </div>
                        )
                    })
                }
            </div>
            <h4 className="text-black1 text-xl font-monts font-bold capitalize">categories:</h4>
            <div className="w-full flex flex-col items-start gap-10">
                {
                    [0,1,2,3].map((i)=>{
                        return(
                        <div key={i} className="w-full flex justify-between items-center">
                            <h5 className="text-black1 font-monts font-bold leading-6 tracking-tight">Best Crypto & Blockchain Now</h5>
                            <span className="text-blue4 font-lato font-bold">(19)</span>
                        </div>
                        )
                    })
                }
            </div>
            <div className="pb-8 bg-white4/54 flex flex-col items-center gap-5 rounded-xl">
                <Img src={Placeholder} alt='pic' className='w-86.25 h-61.25 object-contain'></Img>
                <Minicounter></Minicounter>
                <Btn text='get pre-sale list'></Btn>
            </div>
        </div>
        </>
    )
}

export default Sidebar