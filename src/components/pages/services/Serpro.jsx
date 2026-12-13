import Para from "../../../ui/Para"
import SerCards from "./serCards"

const Serpro = function(){

    return(
        <section className="my-20">
            <div className="container">
                <div className="flex flex-col items-center gap-8">
                    <h2 className="text-black1 text-4xl font-monts font-bold">Best Services for Crypto Projects</h2>
                    <Para className='w-181.25 text-grey3 text-center' text = 'Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros'></Para>
                    <div className="py-8.5 w-246.25 flex justify-evenly items-center bg-white">
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-orange2 text-4xl font-monts font-bold">2.0 bn</h3>
                            <span className="text-black1 text-center font-lato font-bold">
                                Daily volume of currency
                            </span>
                        </div>
                        <span className="w-px h-25 bg-grey3"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-orange2 text-4xl font-monts font-bold">18M+</h3>
                            <span className="text-black1 text-center font-lato font-bold">
                                Accredited Investors
                            </span>
                        </div>
                        <span className="w-px h-25 bg-grey3"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-orange2 text-4xl font-monts font-bold">14,000</h3>
                            <span className="text-black1 text-center font-lato font-bold">
                                Transactions per second
                            </span>
                        </div>
                        <span className="w-px h-25 bg-grey3"></span>
                        <div className="flex flex-col items-center gap-5">
                            <h3 className="text-orange2 text-4xl font-monts font-bold">1000</h3>
                            <span className="text-black1 text-center font-lato font-bold">
                                Liquidity Score
                            </span>
                        </div>
                    </div>
                    <SerCards></SerCards>
                </div>
            </div>
        </section>
    )
}

export default Serpro