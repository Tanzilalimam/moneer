import Para from "../../../ui/Para"
import Btn from "../../../ui/Btn"

const Gidea = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex flex-col items-center gap-8">
                    <h2 className="text-black1 text-3xl font-monts font-bold capitalize">
                        we are ready to help grow your idea
                    </h2>
                    <Para className="w-181.25 text-grey3 text-center" text='Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus'></Para>
                    <div className="grid grid-cols-1 items-center gap-10">
                        <div className="w-full flex justify-between items-center">
                <div className="flex flex-col items-center gap-5">
                    <div className="flex items-center">
                    <label htmlFor="uName"></label>
                      <input type="text" name="uName" id="uName" className=" mr-5 py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Your name" />
                    <label htmlFor="email"></label>
                      <input type="text" name="email" id="uEmail" className="py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Your email" />
                    </div>
                    <div className="flex items-center">
                    <label htmlFor="cName"></label>
                      <input type="text" name="cName" id="cName" className=" mr-5 py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Company name" />
                    <label htmlFor="pNum"></label>
                      <input type="text" name="pNum" id="pNum" className="py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg" placeholder="Phone Number" />
                    </div>
                    <label htmlFor="tarea"></label>
                    <textarea name="tarea" id="tarea" className="p-3 w-133.75 min-h-54.75 text-grey3 font-lato leading-7 border border-grey4/73 rounded-3xl" placeholder="Tell about your project"></textarea>
                    <Btn text= 'send'></Btn>
                </div>
            </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Gidea