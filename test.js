//reverse a string

my_string="your name is John"

function reverse_string(str){
    return str.split("").reverse().join("")
}

console.log(reverse_string(my_string))

//function to count number of vowels in a string
vowels=["a","e","i","o","u"]
function countVowels(str){
    let count=0
    for(let i=0;i<str.length;i++){
        if(vowels.includes(str[i])){
            count++
        }
    }
    return count
}

console.log("The number of vowels are " + countVowels(my_string))

//find largest number in array

my_array=[20,33,23,45,34,22,90,56,45,32,76]

 function findMax(num){
    let max=num[0]
    for(let i=0;i<num.length;i++){
        if(num[i]>max){
            max=num[i]
        }
    }
    return max
 }
 console.log(findMax(my_array))

 //sort numbers in ascending order
function sortNumbers(num){
    return num.sort((a,b)=>a-b)
}
console.log(sortNumbers(my_array))

//check if number is prime
function isPrime(num){
    for(let i=0;i>num;i++){
        if(num%i===0){
            return `The number ${num} is not prime`
        }
    }
    return `The number ${num} is prime`
}
console.log(isPrime(7))

//remove duplicate from an array
fruits=["apple","banana","orange","apple","banana"]
function removeDuplicate(arr){
    let unique=[]
    let duplicate=[]
    for(let i=0; i<arr.length; i++){
        if(unique.includes(arr[i])){
            console.log(arr[i] + " is duplicate")
            duplicate.push(arr[i])
            continue
        }
        unique.push(arr[i])
    }
    console.log("duplicate",duplicate) 
    return unique   
}
console.log("unique",removeDuplicate(fruits))

//check forbiden word
const forbiden_words=["bad","terrible","horrible","sex","kill"]
const input="this is a bad word and I will kill you"
function isForbiden(str){
    for(let i=0; i<forbiden_words.length;i++){
        if(str.includes(forbiden_words[i])){
            return `The word '${forbiden_words[i]}' is forbiden`
        }
    }
    return "The word is not forbiden"
}
console.log(isForbiden(input))

