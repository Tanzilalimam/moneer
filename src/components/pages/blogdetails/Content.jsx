import Para from "../../../ui/Para"
import Img from "../../../ui/Img"
import Cardimg from '../../../assets/img/cardimg.png'

const Content = function(){

    return(
        <>
        <div className="flex flex-col items-end gap-15">
                <div className="pb-5 flex flex-col items-start gap-3 border-b border-b-grey2">
                    <Img src={Cardimg} alt='pic' className={`w-175 h-100 object-cover`}></Img>
                    <div className="flex items-center gap-7">
                        <div className="flex items-center gap-1">
                            <Para className='text-grey3 text-sm font-bold capitalize' text='by: '></Para>
                            <Para className='text-blue4 text-sm font-bold capitalize' text={'author'}></Para>
                        </div>
                        <div className="flex items-center gap-1">
                            <Para className='text-grey3 text-sm font-bold capitalize' text='published on: '></Para>
                            <Para className='text-blue4 text-sm font-bold capitalize' text={'date'}></Para>
                        </div>
                    </div>
                    <h4 className="w-170 text-black1 text-3xl font-monts font-bold leading6 tracking-tighter">Aliquam a ultrices massa, in ornare velit. Nam posuere auctor leo, ac feugiat sem. Proin efficitur, sapien nec cursus gravida, massa dui elementum mi, vitae lacinia tortor urna vel eros. Maecenas ornare mi ut facilisis lacinia</h4>
                    <Para className='w-170 text-grey3 font-bold leading-7' text={`Integer posuere fermentum pretium. Proin malesuada velit rutrum hendrerit aliquet. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Maecenas eu condimentum lectus. Mauris feugiat posuere nulla in consectetur. Duis ut enim ut odio ultrices pretium volutpat ac leo. Cras auctor ut turpis in mattis. Aliquam a ultrices massa, in ornare velit. Nam posuere auctor leo, ac feugiat sem. Proin efficitur, sapien nec cursus gravida, massa dui elementum mi, vitae lacinia tortor urna vel eros. Maecenas ornare mi ut facilisis lacinia. Donec vitae justo ac lacus tincidunt mollis non vitae ex. Curabitur tempus purus ac rhoncus commodo.`}></Para>
                    <Para className='w-170 text-grey3 font-bold leading-7' text={`Sed eu maximus dui. Nullam congue tempor nulla aliquam pharetra. Pellentesque in tortor sem. Vivamus et pulvinar ligula. Phasellus et ligula odio. In hac habitasse platea dictumst. Maecenas vestibulum dictum aliquam. Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra. Quisque at nisi purus. Duis libero diam, egestas sit amet metus sit amet, suscipit tincidunt arcu. Duis lacus quam, imperdiet eu fermentum ac, eleifend non lectus. Aliquam viverra turpis consequat, bibendum lacus at, sollicitudin felis. Duis iaculis ac sem consectetur cursus. Nulla facilisi. Integer iaculis quam at ex semper, quis accumsan nunc posuere. Pellentesque cursus faucibus ante`}></Para>
                    <Img src={Cardimg} alt='pic' className={`w-151.25 h-91 rounded-xl object-cover`}></Img>
                    <Para className='w-170 text-grey3 font-bold leading-7' text={`Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Pellentesque congue nisl ipsum, in vulputate enim vestibulum vitae. Nam lobortis ornare sapien nec pharetra. Sed erat leo, feugiat eu ornare et, pulvinar ac leo. Sed in magna ante. Nunc eget blandit dui. Fusce vel lorem ut dolor luctus euismod sit amet a odio. Phasellus fringilla nec massa vel pretium. Quisque ornare congue tellus non vulputate. Ut consequat tellus felis, luctus faucibus risus luctus in. Maecenas at diam nec quam elementum ornare a ut sapien. Suspendisse ac risus placerat, facilisis dolor nec, vehicula sapien`}></Para>
                    <div className="p-3 w-166 border-l-4 border-l-purple1 rounded-sm">
                        <h3 className="text-7xl text-purple1 font-lato font-bold">"</h3>
                        <span className="text-black1 text-2xl font-lato leading-9"><i>Nullam pharetra aliquam elit sit amet fermentum. Sed eu maximus. Quisque enim lorem, tincidunt sit amet tincidunt in, fermentum in nisis faucibus nec enim. Morbi non tellus justo</i></span>
                        <h5 className="mt-3 text-black1 font-monts font-bold tracking-tight capitalize">tom federson</h5>
                    </div>
                    <Para className='w-170 text-grey3 font-bold leading-7' text={`Nam lobortis ornare sapien nec pharetra. Sed erat leo, feugiat eu ornare et, pulvinar ac leo. Sed in magna ante. Nunc eget blandit dui. Fusce vel lorem ut dolor luctus euismod sit amet a odio. Phasellus fringilla nec massa vel pretium. Quisque ornare congue tellus non vulputate. Ut consequat tellus felis, luctus faucibus risus luctus in. Maecenas at diam nec quam elementum ornare a ut sapien. Suspendisse ac risus placerat, facilisis dolor nec, vehicula sapien dolor`}></Para>
                </div>
        </div>
        </>
    )
}

export default Content