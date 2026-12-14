import Img from "../../../ui/Img"
import Placeholder from '../../../assets/img/placeholder.png'
import dummyData from "../../../data/dummyData"
import Para from "../../../ui/Para"
import Btn from "../../../ui/Btn"

const Blockchain = function(){

    return(
        <section className="py-22.5 bg-white4/55">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div className="flex flex-col items-start gap-8">
                        <h2 className="w-143.5 text-black1 text-4xl font-monts font-bold">Maximize your blockchain investment</h2>
                        <div className="grid grid-cols-2 gap-5">
                        {
                        dummyData.blockChain.map((item)=>{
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
                    <label htmlFor="email"></label>
                    <input type="text" name="email" id="uEmail" className="py-2 px-4 w-1/2 text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Your email" />
                    <Btn text='subscribe'></Btn>
                    </div>
                    <Img src={Placeholder} alt='pic'></Img>
                </div>
            </div>
        </section>
    )
}

export default Blockchain