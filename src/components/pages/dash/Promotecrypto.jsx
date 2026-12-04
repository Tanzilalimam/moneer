import Img from "../../../ui/Img"
import Elements from '../../../assets/img/elements.png'

const Promotecrypto = function(){

    return(
        <section className="my-15 bg5">
            <div className="px-10 flex justify-between items-center">
                <div className="flex flex-col items-start gap-10">
                    <h2 className="text-black1 text-3xl font-monts font-bold leading-12">Promote your Cryptocurrency</h2>
                </div>
                <div className="">
                    <Img src={Elements} alt='elem'></Img>
                </div>
            </div>
        </section>
    )
}

export default Promotecrypto