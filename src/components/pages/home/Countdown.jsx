// import { useEffect, useState } from "react"

// const targetDate = new Date("2027-02-01T00:00:00").getTime();

// const calculateTime = function(){
//     const difference = targetDate - Date.now();
//     if(difference <=0){
//         return{
//             days: 0,
//             hours: 0,
//             minutes: 0,
//             seconds: 0,
//         }
//     }
//     return{
//     days: Math.floor(difference/(1000*60*60*24)),
//     hours: Math.floor(difference/(1000*60*60)%24),
//     minutes: Math.floor(difference/(1000*60)%60),
//     seconds: Math.floor((difference/1000)%60),
//     }
// }
// const Countdown = function(){
// const [timeLeft, setTimeLeft] = useState(calculateTime);

// useEffect(function(){
//     const timer = setInterval(function(){
//         setTimeLeft(calculateTime());

//          if(targetDate <= Date.now()){
//             clearInterval(timer);
//         }

//     }, 1000);
//     return function(){
//         clearInterval(timer);
//     }
// }, []);

// const dateObj = [
//     {label: 'days', value: timeLeft.days},
//     {label: 'hours', value: timeLeft.hours},
//     {label: 'minutes', value: timeLeft.minutes},
//     {label: 'seconds', value: timeLeft.seconds},
// ]

//     return(
//         <>
//             <div className="py-12 px-12 bg-blue2/50 flex flex-col items-center gap-3 rounded-xl">
//             <h3 className="text-grey2 text-3xl font-monts font-bold capitalize">pre-sale ICO starts in:</h3>
//             <div className="flex items-start gap-4">
//             {
//                 dateObj.map((item, index)=>{
//                 return(
//                 <div key={item.label} className="flex items-start gap-2">
//                     <div className="flex flex-col items-center gap-3">
//                     <div className="flex items-center gap-3">
//                         <p className="text-orange2 text-xl font-monts font-bold">{String(item.value).padStart(2, '0')}</p>
//                     </div>
//                     <div className="flex items-center">
//                         <span className="text-grey2 text-xs font-lato font-semibold capitalize">{item.label}</span>
//                     </div>
//                     </div>
//                     {index!==3 &&(<span className="text-grey2 text-lg font-lato font-bold">:</span>)}
//                 </div>
//                 )})
//             }
//             </div>
//             </div>
//         </>
//     )
// }

// export default Countdown

import { useEffect, useState } from "react"

const targetDate = new Date("2027-01-01T00:00:00").getTime();

const calculateTime = function(){
    const difference = targetDate - Date.now();
    if(difference <=0){
        return{
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        }
    }
        return{
            days: Math.floor(difference/(1000*60*60*24)),
            hours: Math.floor(difference/(1000*60*60)%24),
            minutes: Math.floor(difference/(1000*60)%60),
            seconds: Math.floor((difference/1000)%60),
        }
}

const Countdown = function(){
const [timeLeft, setTimeLeft] = useState(calculateTime);

useEffect(function(){
const timer = setInterval(function(){
    setTimeLeft(calculateTime());

    if(targetDate <= Date.now()){
        clearInterval(timer);
    }

}, 1000);

return function(){
    clearInterval(timer);
}
}, []);

const dateObj = [
    {label: 'days', value: timeLeft.days},
    {label: 'hours', value: timeLeft.hours},
    {label: 'minutes', value: timeLeft.minutes},
    {label: 'seconds', value: timeLeft.seconds},
]

    return(
        <>
        <div className="text-white/80 py-12 px-24 bg-blue2/55 rounded-xl flex flex-col items-center gap-5">
            <h3>pre sale</h3>
        <div className="flex items-start gap-2">
            {
                dateObj.map((item, index)=>{
                    return(
                    <div className="flex items-start gap-2">
                        <div className="flex flex-col items-center gap-3">
                        <p>{String(item.value).padStart(2, '0')}</p>
                        <span>{item.label}</span>
                        </div>
                        {index!==3 &&(
                            <span>:</span>
                        )}
                    </div>
                    )
                })
            }
        </div>
        </div>
        </>
    )
}

export default Countdown