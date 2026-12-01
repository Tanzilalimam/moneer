import Img from "../../../ui/Img"
import Pointer1 from '../../../assets/img/pointer1.png'
import Pointer2 from '../../../assets/img/pointer2.png'
import Pointer3 from '../../../assets/img/pointer3.png'
import Line from '../../../assets/img/line.png'
import Appscr from '../../../assets/img/appscr.png'
import Btn from "../../../ui/Btn"

const Reporterapp = function(){

    return(
        <section className="mt-10 mb-30 py-25 bg-white3 relative">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                    <h2 className="text-black1 text-4xl font-monts font-bold capitalize">
                        market reporter app
                    </h2>
                    <p className="w-181.25 text-grey3 text-center font-lato leading-7">Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper non. Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus</p>
                    <div className="flex items-center gap-5">
                        <Img src={Pointer1} alt='img'></Img>
                        <Img src={Line} alt='line'></Img>
                        <Img src={Pointer2} alt='img'></Img>
                        <Img src={Line} alt='line'></Img>
                        <Img src={Pointer3} alt='img'></Img>
                    </div>
                    <div className="flex gap-42">
                        <h5 className="w-42 text-black1 text-lg text-center font-monts font-bold leading-5.5 tracking-[.53px]">Get App & Register for an ICO</h5>
                        <h5 className="w-42 text-black1 text-lg text-center font-monts font-bold leading-5.5 tracking-[.53px]">The minimal amount that you can invest</h5>
                        <h5 className="w-42 text-black1 text-lg text-center font-monts font-bold leading-5.5 tracking-[.53px]">Get App & Register for an ICO</h5>
                    </div>
                    <Img src={Appscr} alt='app' className='pl-41'></Img>
                    <div className="flex flex-col items-center gap-5">
                        <h3 className="text-black1 font-monts font-bold tracking-[.07px]">Pre-sale has already started</h3>
                        <p className="w-181.25 text-grey3 text-center font-lato leading-6.5">Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus </p>
                        <Btn text='get free trial app'></Btn>
                    </div>
                    <div className="py-8.5 w-246.25 flex justify-evenly items-center bg-purple1 rounded-xl absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2">
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-white text-4xl font-monts font-bold">2.0 bn</h3>
                            <span className="text-grey2 text-center font-lato">
                                Daily volume of currency
                            </span>
                        </div>
                        <span className="w-0.5 h-25 bg-white/37"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-white text-4xl font-monts font-bold">18M+</h3>
                            <span className="text-grey2 text-center font-lato">
                                Accredited Investors
                            </span>
                        </div>
                        <span className="w-0.5 h-25 bg-white/37"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-white text-4xl font-monts font-bold">14,000</h3>
                            <span className="text-grey2 text-center font-lato">
                                Transactions per second
                            </span>
                        </div>
                        <span className="w-0.5 h-25 bg-white/37"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-white text-4xl font-monts font-bold">1000</h3>
                            <span className="text-grey2 text-center font-lato">
                                Liquidity Score
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Reporterapp