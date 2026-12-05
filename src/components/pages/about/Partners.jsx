import Img from "../../../ui/Img"
import Placeholdermini from '../../../assets/img/placeholdermini.png'

const Partners = function(){

    return(
        <section className="py-15 bg-white3">
            <div className="container">
                <div className="flex justify-between items-center">
                {
                    [0,1,2,3,4,5].map(()=>{
                        return(
                        <Img src={Placeholdermini} alt='pic'></Img>
                        )
                    })
                }
                </div>
            </div>
        </section>
    )
}

export default Partners