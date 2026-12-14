import Img from "../../ui/Img"
import Icn from '../../assets/img/icon4.png'

const Company = function(){

    return(
        <section className="my-15">
            <div className="container">
                <div className="flex justify-center items-center gap-20">
                    {
                        [0,1,2,3,4,5,6].map((i)=>{
                            return(
                                <marquee behavior="" direction='right'>
                                    <Img key={i} src={Icn} alt='img'></Img>
                                </marquee>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default Company
