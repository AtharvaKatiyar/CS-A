// console.log('1. Start')
// setTimeout(() => {
//     console.log('2. Inside setTimeout')
// }, 2000);
// console.log('Waiting.....');
// setTimeout(() => {
//     console.log('3. End')
// },2000);



function bakeCake(myCallback) {
    console.log('Baking cake...');
    setTimeout(() => {
        console.log('Cake is ready!');
        myCallback();
    }, 3000);
}

bakeCake(()=>{
    console.log('Enjoy your cake!');
});

//write a program in js to see if you can go to kashmir or not based on the petrol amount using the promises
c

function canGoToKashmirAsync(petrolAmount) {
    return new Promise((resolve, reject) => {
        if (petrolAmount >= 100) {
            resolve('You can go to Kashmir!');
        } else {
            reject('Not enough petrol to go to Kashmir.');
        }
    });
}

async function checkKashmirTrip(petrolAmount) {
    try {
        const message = await canGoToKashmirAsync(petrolAmount);
        console.log(message);
    } catch (error) {
        console.log(error);
    }
}

checkKashmirTrip(120);
checkKashmirTrip(50);

