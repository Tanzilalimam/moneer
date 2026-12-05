
const Infochart = function(){

    return(
        <section>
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
        </section>
    )
}

export default Infochart