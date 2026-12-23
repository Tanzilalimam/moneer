import Btn from "../../../ui/Btn"
import Para from "../../../ui/Para"

const Idea = function(){

    return(
        <>
        <div className="flex flex-col items-center gap-8">
            <h2 className="text-black1 text-3xl font-monts font-bold capitalize">We are ready to help grow your idea</h2>
            <Para text='Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus' className='text-grey3'></Para>
            <div className="grid grid-cols-2 gap-4">
                <input type="text" name="pname" className="px-5 py-3 w-88.5 text-grey3 font-lato bg-white4/53 border border-grey4/74 rounded-3xl" placeholder="your name"/>
                <input type="text" name="pname" className="px-5 py-3 w-88.5 text-grey3 font-lato bg-white4/53 border border-grey4/74 rounded-3xl" placeholder="your email"/>
                <input type="text" name="pname" className="px-5 py-3 w-88.5 text-grey3 font-lato bg-white4/53 border border-grey4/74 rounded-3xl" placeholder="company name"/>
                <input type="text" name="pname" className="px-5 py-3 w-88.5 text-grey3 font-lato bg-white4/53 border border-grey4/74 rounded-3xl" placeholder="phone number"/>
            </div>
            <textarea name="tarea" className="px-5 py-3 w-full text-grey3 font-lato bg-white4/53 border border-grey4/74 rounded-3xl" placeholder="tell us about your project"></textarea>
            <Btn text='send'></Btn>
        </div>
        </>
    )
}

export default Idea