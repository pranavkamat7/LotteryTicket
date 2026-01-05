
function getDigitNum(n){

    let arr = new Array(n)

    for(let i=0; i<n;i++){

        let random = Math.floor(Math.random()*10)
        arr[i]=random
        
    }
    return arr

}

function sumAll(arr){

    let sum = 0

    for(let n of arr){
        sum+=n
    }
    return sum

}

function getLuckyNum(){

    let random = Math.floor(Math.random()*27)

    return random

}

export {getDigitNum,sumAll,getLuckyNum}