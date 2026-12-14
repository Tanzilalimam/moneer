import Img from "../../../ui/Img"
import Pointer1 from '../../../assets/img/pointer1.png'
import Pointer2 from '../../../assets/img/pointer2.png'
import Pointer3 from '../../../assets/img/pointer3.png'
import Line from '../../../assets/img/line.png'

const Rapps = function(){

    return(
        <section className="my-5">
            <div className="container">
                <div className="flex flex-col items-center gap-10">
                    <h2 className="text-black1 text-4xl font-monts font-bold capitalize">
                        get started today
                    </h2>
                    <p className="w-181.25 text-grey3 text-center font-lato leading-7">Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper non. Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus</p>
                    <div className="flex items-center gap-5">
                        <Img src={Pointer1} alt='img'></Img>
                        <Img src={Line} alt='line'></Img>
                        <Img src={Pointer2} alt='img'></Img>
                        <Img src={Line} alt='line'></Img>
                        <Img src={Pointer3} alt='img'></Img>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Rapps