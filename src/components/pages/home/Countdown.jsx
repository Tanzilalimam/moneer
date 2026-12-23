import { useEffect, useState } from "react" 

const targetDate = new Date("2027-01-15T00:00:00").getTime();

const Countdown = function(){
let calculateTime = function(){
    const difference = targetDate - Date.now();
    if(difference <= 0){
        return{
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        }
    }

    return{
        days: Math.floor(difference/(1000*60*60*24)),
        hours: Math.floor((difference/(1000*60*60)) % 24),
        minutes: Math.floor((difference/(1000*60)) % 60),
        seconds: Math.floor((difference/1000) % 60),
    }
}

    let [timeLeft, setTimeLeft] = useState(calculateTime);

    useEffect(function(){
        let timer = setInterval(function(){
            setTimeLeft(calculateTime());
        }, 1000);

        // return ()=> clearInterval(timer);
        return function(){
          clearInterval(timer);
         }
    },[])

    return(
        <>
        <div className="py-7 px-16 bg-blue2/33 text-center rounded-xl">
            <h3 className="flex flex-col justify-center items-center gap-6 text-grey2 text-lg  font-bold">Pre-Sale ICO starts in</h3>
            <div className="flex justify-center items-center gap-5">
                {[
                    {label: 'days', value: timeLeft.days},
                    {label: 'hours', value: timeLeft.hours},
                    {label: 'min', value: timeLeft.minutes},
                    {label: 'sec', value: timeLeft.seconds},
                ].map((item, index)=>{
                    return(
                        <div key={item.label} className="flex items-start gap-3">
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-orange1 text-2xl font-bold">
                                {String(item.value).padStart(2, '0')}
                            </span>
                            <span className="text-grey2 text-sm capitalize">
                                {item.label}
                            </span>
                            </div>
                            {index!==3 &&(
                                <span className="text-orange1 text-xl">:</span>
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