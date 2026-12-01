import { FaCoins, FaLightbulb, FaUserShield } from "react-icons/fa";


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
        id: 3,
        title: "ICO tokens",
        tabKey: 'ico tokens',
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
        id: 4,
        title: "investors guide",
        tabKey: 'investors guide',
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
],
}

export default dummyData