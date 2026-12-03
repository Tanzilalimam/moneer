import Btn from "../../../ui/Btn"

const Signup = function(){

    return(
        <section className="py-15 bg-white3">
            <div className="container">
                <div className="flex flex-col items-center gap-5">
                    <h3 className="text-blue4 text-xl font-monts font-bold tracking-[1.07px]">Get crypto analysis, news and updates</h3>
                    <h2 className="text-black1 text-3xl font-monts font-bold leading-13">Sign up here so you don't miss a single newsletter</h2>
                    <label htmlFor="email"></label>
                      <input type="text" name="email" id="uEmail" className="py-2 px-4 w-1/2 text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Your email" />
                      <Btn text='subscribe'></Btn>
                </div>
            </div>
        </section>
    )
}

export default Signup