import { FaCoins, FaLightbulb, FaUserShield, FaFileInvoiceDollar, FaHandHoldingMedical, FaEnvelope, FaPhoneAlt  } from "react-icons/fa";
import { FaMoneyBills, FaLocationDot  } from "react-icons/fa6";
import { GiPayMoney } from "react-icons/gi";
import { AiOutlineStock } from "react-icons/ai";
import { IoRocket } from "react-icons/io5";
import { MdChevronRight } from "react-icons/md";
import List from '../assets/img/list.png';
import Give from '../assets/img/give.png';
import Image from '../assets/img/image.png';
import Cback from '../assets/img/cback.png';
import Fsol from '../assets/img/fsol.png';
import Cuscare from '../assets/img/cuscare.png';
import Wall from '../assets/img/wall.png';
import Placeholder from '../assets/img/Placeholder.png'
import Icon1 from '../assets/img/icon1.png'
import Icon2 from '../assets/img/icon2.png'
import Icon3 from '../assets/img/icon3.png'
import Icon4 from '../assets/img/icon4.png'
import Icon5 from '../assets/img/icon5.png'
import Icon6 from '../assets/img/icon6.png'

const dummyData = {
navData: [
    {
        id: 1,
        label: 'home',
        url: '/'
    },
    {
        id: 2,
        label: 'about us',
        url: '/about'
    },
    {
        id: 3,
        label: 'services',
        url: '/service'
    },
    {
        id: 4,
        label: 'pages',
        url: '/page'
    },
    {
        id: 5,
        label: 'blog',
        url: '/blog'
    },
    {
        id: 6,
        label: 'contact us',
        url: '/contact'
    },
    {
        id: 7,
        label: 'portfolio',
        url: '/portfolio'
    },
],

footData: [
    {
        id: 1,
        label: 'about us',
        url: '/about'
    },
    {
        id: 2,
        label: 'our services',
        url: '/service'
    },
    {
        id: 3,
        label: 'price plans',
        url: '/plan'
    },
    {
        id: 4,
        label: 'blog',
        url: '/blog'
    },
    {
        id: 5,
        label: 'FAQ',
        url: '/faq'
    },
    {
        id: 6,
        label: 'contact us',
        url: '/contact'
    },
],

recentNews: [
    {
        id: 1,
        title: 'Crypto PR: The good, the bad and the shoddy',
        date: 'Published on: June 10, 2021',
        url: '/'
    },
    {
        id: 2,
        title: 'How to build an exemplary crypto exchange…',
        date: 'Published on: June 08, 2021',
        url: '/'
    },
    {
        id: 3,
        title: 'Ethereum’s Ist Hard Fork, Important Updates…',
        date: 'Published on: June 06, 2021',
        url: '/'
    },
],

feature: [
    {
        id: 1,
        icon: FaCoins,
        title: 'Converts well, receive more',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 2,
        icon: FaLightbulb,
        title: 'Transactions made easy with app use',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 3,
        icon: FaUserShield,
        title: 'The most secured currency ever',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
],

dFeature: [
    {
        id: 1,
        icon: GiPayMoney,
        title: 'Fundraising Mechanism ',
        label: ' Suspendisse nec tempus massa. Mauris sed justo at tellus dignissim fringilla at non lorem. Vivamus ultricies sit amet eros vitae lobortis',
    },
    {
        id: 2,
        icon: AiOutlineStock,
        title: 'KYC/AML Checks ',
        label: 'Maecenas tempus lacus dignissim, fringilla magna at, porta ligula. Morbi bibendum magna urna, ut mollis ligula commodo eu. Integer',
    },
    {
        id: 3,
        icon: IoRocket,
        title: 'Marketing Strategy ',
        label: 'Vivamus ultricies sit amet eros vitae lobortisSuspendisse potenti. Nunc imperdiet placerat quam vitae semper. Suspendisse nec tempus massa',
    },
],

infoCounter: [
    {
        id: 1,
        title: '200M+',
        label: 'Token launches'
    },
    {
        id: 2,
        title: '100%',
        label: 'Instant but-in'
    },
    {
        id: 3,
        title: '24/7',
        label: 'Market places'
    },
],

infoChart: [
    {
        id: 1,
        label: 'secure paid',
        price: '150k'
    },
    {
        id: 2,
        label: 'crowd funding',
        price: '450k'
    },
    {
        id: 3,
        label: "verified ICO's",
        price: '20k'
    },
],

faqTab: [
    {
        id: 1,
        title: "beginner's guide",
        tabKey: 'beginners guide',
        tabContent:[
            {
                id: 1,
                label: 'What is cryptocurrency? A guide for beginners',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 2,
                label: 'How does blockchain work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 3,
                label: 'What Is Dollar-Cost Averaging?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 4,
                label: 'What Is An ICO Token And How Does It work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 5,
                label: 'What Is Ripple. Everything You Need To Know',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 6,
                label: 'A 5-Step Guide to Planning Your IDO',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
        ]
        
    },
    {
        id: 2,
        title: "security",
        tabKey: 'security',
        tabContent:[
            {
                id: 1,
                label: 'What is cryptocurrency? A guide for security',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 2,
                label: 'How does blockchain work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 3,
                label: 'What Is Dollar-Cost Averaging?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 4,
                label: 'What Is An ICO Token And How Does It work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 5,
                label: 'What Is Ripple. Everything You Need To Know',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 6,
                label: 'A 5-Step Guide to Planning Your IDO',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
        ]
        
    },
    {
        id: 3,
        title: "ICO tokens",
        tabKey: 'ico tokens',
        tabContent:[
            {
                id: 1,
                label: 'What is cryptocurrency? A guide for ico tokens',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 2,
                label: 'How does blockchain work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 3,
                label: 'What Is Dollar-Cost Averaging?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 4,
                label: 'What Is An ICO Token And How Does It work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 5,
                label: 'What Is Ripple. Everything You Need To Know',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 6,
                label: 'A 5-Step Guide to Planning Your IDO',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
        ]
        
    },
    {
        id: 4,
        title: "investors guide",
        tabKey: 'investors guide',
        tabContent:[
            {
                id: 1,
                label: 'What is cryptocurrency? A guide for investors',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 2,
                label: 'How does blockchain work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 3,
                label: 'What Is Dollar-Cost Averaging?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 4,
                label: 'What Is An ICO Token And How Does It work?',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 5,
                label: 'What Is Ripple. Everything You Need To Know',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
            {
                id: 6,
                label: 'A 5-Step Guide to Planning Your IDO',
                text: 'Vestibulum nec condimentum dolor. Cras viverra arcu nec scelerisque ornare. Quisque ut nulla ac eros egestas sollicitudin. Duis ut urna iaculis, tincidunt dui vitae, scelerisque metus. Quisque malesuada non dui id faucibus. Sed sodales dapibus vestibulum. Phasellus imperdiet tellus ac mauris congue, sit amet condimentum augue elementum',
            },
        ]
        
    },
],

solution: [
    {
        id: 1,
        label: 'Pre-Sale Starts',
        text: 'August 23, 2021'
    },
    {
        id: 2,
        label: 'Minimal amount to Investors',
        text: '0,2 BTC/ 1 BSC/ 1 ETH'
    },
    {
        id: 3,
        label: 'End Sale',
        text: 'Sept. 28, 2021'
    },
    {
        id: 4,
        label: 'Token Rate',
        text: '1 Token=0.0000001 USD'
    },
],

promoteCrypto: [
    {
        id: 1,
        img: Give,
        title: 'IEOs take place on a crypto exchange on behalf of the company that is launching new tokens',
        text: 'Quisque maximus, felis quis varius tincidunt, urna libero ultrices magna, non maximus odio turpis vitae est. Aliquam sit amet urna lectus. Donec id elementum diam. Cras enim odio, ornare in tellus non, fermentum ornare arcu. Pellentesque turpis felis, scelerisque '
    },
    {
        id: 2,
        img: List,
        title: 'Additional marketing strategies in order to raise the liquidity of the IEO asset',
        text: 'Donec id elementum diam. Cras enim odio, ornare in tellus non, fermentum ornare arcu. Pellentesque turpis felis, scelerisque '
    },
],

rPro: [
    {
        id: 1,
        img: Image,
        cat: 'Blockchain IoT/Firmware',
        text: 'Build trust IoT data  for Mobile Crypto Wallet App'
    },
    {
        id: 2,
        img: Image,
        cat: 'Crypto PR',
        text: 'Optimization of Crypto PR Strategy'
    },
    {
        id: 3,
        img: Image,
        cat: 'Development',
        text: 'Tracking Splution to accelerate the shipmen process'
    },
],

trust: [
    {
        id:1,
        img: Cback,
        title: 'Safe and Confidential ',
        text: 'Nunc rhoncus scelerisque nulla sit amet aliquet. Vivamus nec erat tellus. Proin ut porta neque'
    },
    {
        id:2,
        img: Fsol,
        title: 'Fast Solutions',
        text: 'Suspendisse potenti. Nunc imperdiet placerat quam vitae semper. Suspendisse nec'
    },
    {
        id:3,
        img: Cuscare,
        title: 'Customer Care',
        text: 'Duis mauris tellus, interdum eget faucibus ut, euismod ut est. Curabitur sed erat nec'
    },
    {
        id:4,
        img: Wall,
        title: 'Cashback Program',
        text: 'Fusce gravida aliquet imperdiet. Nullam ultrices arcu id purus lacinia, a viverra'
    },
],

investCrypto: [
    {
        id: 1,
        title: 'Solid variety of altcoin choices:',
        text: 'Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor'
    },
    {
        id: 2,
        title: 'Extremely simple user interface:',
        text: 'Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit'
    },
    {
        id: 3,
        title: 'Extremely simple user interface:',
        text: 'Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit'
    },
],

stuffTab: [
    {
        id: 1,
        title: "advisors",
        tabKey: 'advisors',
        tabContent:[
            {
                id: 1,
                img: Image,
                uName: 'Richard D. Brandon',
                ico_s: 87,
                rate: 4.36
            },
            {
                id: 2,
                img: Image,
                uName: 'George McMillan',
                ico_s: 81,
                rate: 4.12
            },
            {
                id: 3,
                img: Image,
                uName: 'Alexander Ferguson',
                ico_s: 76,
                rate: 3.65
            },
            {
                id: 4,
                img: Image,
                uName: 'William Treors',
                ico_s: 56,
                rate: 3.12
            },
            {
                id: 5,
                img: Image,
                uName: 'George Washington',
                ico_s: 62,
                rate: 3.80
            },
            {
                id: 6,
                img: Image,
                uName: 'clair Simons',
                ico_s: 32,
                rate: 4.87
            },
            {
                id: 7,
                img: Image,
                uName: 'Alex Fred',
                ico_s: 26,
                rate: 4.25
            },
            {
                id: 8,
                img: Image,
                uName: 'Ted F. Davis',
                ico_s: 78,
                rate: 4.24
            },
        ]
    },
    {
        id: 2,
        title: "blockchain people",
        tabKey: 'blockchain',
        tabContent:[
            {
                id: 1,
                img: Image,
                uName: 'Mona Munu',
                ico_s: 17,
                rate: 4.00
            },
            {
                id: 2,
                img: Image,
                uName: 'Tona Tunu',
                ico_s: 30,
                rate: 3.12
            },
            {
                id: 3,
                img: Image,
                uName: 'Ala Alu',
                ico_s: 56,
                rate: 4.65
            },
            {
                id: 4,
                img: Image,
                uName: 'William Treors',
                ico_s: 56,
                rate: 3.12
            },
            {
                id: 5,
                img: Image,
                uName: 'George Washington',
                ico_s: 62,
                rate: 3.80
            },
            {
                id: 6,
                img: Image,
                uName: 'clair Simons',
                ico_s: 32,
                rate: 4.87
            },
            {
                id: 7,
                img: Image,
                uName: 'Alex Fred',
                ico_s: 26,
                rate: 4.25
            },
            {
                id: 8,
                img: Image,
                uName: 'Ted F. Davis',
                ico_s: 78,
                rate: 4.24
            },
        ]
    },
    {
        id: 3,
        title: "investors",
        tabKey: 'investors',
        tabContent:[
            {
                id: 1,
                img: Image,
                uName: 'Kala Kulu',
                ico_s: 48,
                rate: 3.36
            },
            {
                id: 2,
                img: Image,
                uName: 'Nala Nulu',
                ico_s: 18,
                rate: 2.12
            },
            {
                id: 3,
                img: Image,
                uName: 'Ela Elu',
                ico_s: 26,
                rate: 1.65
            },
            {
                id: 4,
                img: Image,
                uName: 'William Treors',
                ico_s: 56,
                rate: 3.12
            },
            {
                id: 5,
                img: Image,
                uName: 'George Washington',
                ico_s: 62,
                rate: 3.80
            },
            {
                id: 6,
                img: Image,
                uName: 'clair Simons',
                ico_s: 32,
                rate: 4.87
            },
            {
                id: 7,
                img: Image,
                uName: 'Alex Fred',
                ico_s: 26,
                rate: 4.25
            },
            {
                id: 8,
                img: Image,
                uName: 'Ted F. Davis',
                ico_s: 78,
                rate: 4.24
            },
        ]
    },
],

services: [
    {
        id: 1,
        img: Icon1,
        title: 'Decentralized Finance (DeFi)',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
    {
        id: 2,
        img: Icon2,
        title: 'Optimization of Crypto PR Strategy',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
    {
        id: 3,
        img: Icon3,
        title: 'IEO on Exchanges Liquidity of the IEO asset',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
    {
        id: 4,
        img: Icon4,
        title: 'Cryptocurrency Analytical Review',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
    {
        id: 5,
        img: Icon5,
        title: 'White Paper Development for Crypto Projects ',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
    {
        id: 6,
        img: Icon6,
        title: 'Listing the Top Exchanges and Solutions',
        text: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
        url: '/service/:id'
    },
],

IEOser: [
    {
        id: 1,
        title: 'Token and Wallet Creation/Development',
        text: 'Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor '
    },
    {
        id: 2,
        title: 'Exchange Listing',
        text: 'Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit'
    },
    {
        id: 3,
        title: 'White Paper Drafting',
        text: 'Mauris vitae nisi porttitor, porttitor nisi in, pharetra nisl. Pellentesque sed est urna. Ut sed ipsum tortor. Suspendisse justo massa, tristique'
    },
    {
        id: 4,
        title: 'Investors Desk',
        text: 'Elementum ligula, non posuere metus. Aliquam bibendum mi egestas mi tempus hendrerit'
    },
],

explore: [
    {
        id: 1,
        icon: MdChevronRight,
        title: 'Blockchain Development',
        text: 'Integer posuere fermentum pretium. Proin malesuada'
    },
    {
        id: 2,
        icon: MdChevronRight,
        title: 'Smart Contracts Regulation',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
    {
        id: 3,
        icon: MdChevronRight,
        title: 'KYC/AML and security checks of all the participants',
        text: 'KYC/AML and security checks of all the participants'
    },
    {
        id: 4,
        icon: MdChevronRight,
        title: '24/7 support on all IEO stages',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
    {
        id: 5,
        icon: MdChevronRight,
        title: 'Decentralized Finance (DeFi)',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
    {
        id: 6,
        icon: MdChevronRight,
        title: 'Marketing/Outreaching Strategy',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
    {
        id: 7,
        icon: MdChevronRight,
        title: 'Efficient listing process',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
    {
        id: 4,
        icon: MdChevronRight,
        title: 'Marketing Plan from CoinMarketCap',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
],

blockChain: [
    {
        id: 1,
        icon: MdChevronRight,
        title: 'Blockchain Development',
        text: 'Integer posuere fermentum pretium. Proin malesuada'
    },
    {
        id: 2,
        icon: MdChevronRight,
        title: 'Smart Contracts Regulation',
        text: 'Integer posuere fermentum pretium. Proin malesuada '
    },
],

blockChainSol: [
    {
        id: 1,
        icon: FaCoins,
        title: 'Converts well, receive more',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 2,
        icon: FaFileInvoiceDollar,
        title: 'Trusted Supplier Management',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 3,
        icon: FaMoneyBills,
        title: 'Blockchain Letter Guarantee',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 4,
        icon: FaHandHoldingMedical,
        title: 'Helthcare and Life Sciences',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 5,
        icon: FaLightbulb,
        title: 'Digital Identity Management',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
    {
        id: 6,
        icon: AiOutlineStock,
        title: 'Supply Chain Transparency',
        label: 'Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend',
    },
],

pricePlans: [
    {
        id: 1,
        img: Placeholder,
        title: 'startups',
        price: '$12.99 /mo',
        offers: [
            {
                id: 1,
                title: 'Mobile App',
                text: 'Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor '
            },
            {
                id: 2,
                title: 'free Marketing Plan',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
            {
                id: 3,
                title: '24/7 Support',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
        ]
    },
    {
        id: 2,
        img: Placeholder,
        title: 'entreprenuers',
        price: '$58.99 /mo',
        offers: [
            {
                id: 1,
                title: 'Website & Mobile App',
                text: 'Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor '
            },
            {
                id: 2,
                title: 'Advanced Marketing Plan',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
            {
                id: 3,
                title: '24/7 Support',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
        ]
    },
    {
        id: 3,
        img: Placeholder,
        title: 'investors',
        price: '$90.99 /mo',
        offers: [
            {
                id: 1,
                title: 'individual development',
                text: 'Aliquam bibendum mi egestas mi tempus hendrerit lorem ipsum dolor '
            },
            {
                id: 2,
                title: 'individual marketing strategy',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
            {
                id: 3,
                title: '24/7 Support',
                text: 'Praesent ultrices tellus sed sapien imperdiet, vel aliquam orci pharetra'
            },
        ]
    },
],

contacts: [
    {
        id: 1,
        icon: FaEnvelope,
        label: 'email',
        infos1: 'moneersupport@email.com',
        infos2: 'moneerhr@email.com'
    },
    {
        id: 2,
        icon: FaPhoneAlt,
        label: 'phone',
        infos1: '(+1) 202-555-0134',
        infos2: '(+1) 123-123-123'
    },
    {
        id: 3,
        icon: FaLocationDot,
        label: 'location',
        infos1: "275 Jimmy Way Copperopolis, California(CA), 95228",
    },
]
}

export default dummyData