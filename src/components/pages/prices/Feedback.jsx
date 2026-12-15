import Img from "../../../ui/Img"
import Para from "../../../ui/Para"
import Cardimg from '../../../assets/img/cardimg.png'

const Feedback = function(){

    return(
        <section className="my-20">
            <div className="container">
                <div className="flex flex-col items-center gap-8">
                <h2 className="text-black1 text-4xl font-monts font-bold capitalize">customers feedback</h2>
                <Para className='w-181.25 text-grey3 text-center' text='Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada'></Para>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {
                            [0,1].map((i)=>{
                                return(
                                <div key={i} className="p-6.5 bg-white4/55 flex flex-col items-start gap-5 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <Img src={Cardimg} alt='pic' className='w-16 h-16 object-cover'></Img>
                                    <div className="flex flex-col items-start gap-0">
                                    <h5 className="text-black1 font-monts font-bold tracking-tight capitalize">Linda Frances</h5>
                                    <Para className='text-grey3 text-xs text-center' text={`CEO “Blockchain LTD”`}></Para>
                                    <span>reviews</span>
                                    </div>
                                </div>
                                    <Para className='w-107 text-grey3 text-center' text='Nunc congue sit amet ex eu suscipit. Praesent in consequat ligula. Etiam faucibus ligula augue, non tempor justo blandit rutrum. Aenean scelerisque sed tellus nec pretium. Curabitur at orci arcu. Maecenas vitae mattis urna, eu faucibus massa'></Para>
                                </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Feedback