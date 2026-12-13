import Para from "../../../ui/Para"
import Img from "../../../ui/Img"
import Cardimg from '../../../assets/img/cardimg.png'

const Lnews = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                    <h2 className="text-black1 text-4xl font-monts font-bold capitalize">latest news</h2>
                    <Para className='w-181.5 text-grey3 text-center' text='Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper non. Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus'></Para>
                    <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-7.5">
                    {
                        [0,1,2].map((item)=>{
                            return(
                            <div key={item.id} className="flex flex-col items-start gap-3">
                                <Img src={Cardimg} alt='pic'></Img>
                                <div className="flex items-center gap-7">
                                    <div className="flex items-center gap-1">
                                        <Para className='text-grey3 text-sm font-bold capitalize' text='by: '></Para>
                                        <Para className='text-blue4 text-sm font-bold capitalize' text={'author'}></Para>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Para className='text-grey3 text-sm font-bold capitalize' text='published on: '></Para>
                                        <Para className='text-blue4 text-sm font-bold capitalize' text={'date'}></Para>
                                    </div>
                                </div>
                                <h4 className="w-86.25 text-black1 font-monts font-bold leading6 tracking-tighter">CCIV Stock: The EV News That Has Churchill Capital Gaining Today</h4>
                                <Para className='w-87.5 text-grey3 font-bold leading-7' text='Cras auctor ut turpis in mattis. Aliquam a ultrices massa, in ornare'></Para>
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

export default Lnews