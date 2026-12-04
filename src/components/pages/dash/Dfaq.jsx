import Img from "../../../ui/Img"
import Placeholder4 from '../../../assets/img/placeholder4.png'
import Btn from "../../../ui/Btn"

const Dfaq = function(){

    return(
        <div className="my-20">
            <div className="w-full flex justify-between items-center">
                <div className="w-[45%]">
                    <Img src={Placeholder4} alt='placeholder4'></Img>
                </div>
                <div className="w-[45%] flex flex-col items-start gap-5">
                    <h2 className="text-blue4 text-[42px] font-monts font-bold">Need More Answers?</h2>
                    <label htmlFor="tarea"></label>
                    <textarea name="tarea" id="tarea" className="p-3 w-133.75 min-h-54.75 text-grey3 font-lato leading-7 border border-grey4/73 rounded-3xl outline-0" placeholder="Your text"></textarea>
                    <div className="flex items-center">
                    <label htmlFor="uName"></label>
                    <input type="text" name="uName" id="uName" className=" mr-5 py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg outline-0" placeholder="Your name" />
                    <label htmlFor="email"></label>
                    <input type="text" name="email" id="uEmail" className="py-2 px-4 w-full text-grey3 font-lato border border-grey4/73 rounded-lg outline-0" placeholder="Your email" />
                    </div>
                    <label htmlFor="cbox"></label>
                    <div>
                    <input type="checkbox" name="cbox" id="cbox" />
                    <span className="mx-2 text-grey3 font-lato">Remember me</span>
                    </div>
                    <Btn text= 'leave a reply'></Btn>
                </div>
            </div>
        </div>
    )
}

export default Dfaq