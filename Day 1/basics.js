// let display=document.getElementById("display")
// console.log(display)

// display.innerHTML = "<b>hello</b>"

// display.innerText = "<b>hello</b>"

// const changeText = () => {
//     let display=document.getElementById("display")
//     console.log(display)

//     display.innerHTML = "Sherin"
// }
let count=0
let add = document.getElementById("add")

const addCount = () => 
{
    count++
    add.innerHTML = count
}

const subCount = () => 
{
    if(count>0)
    {
        count--
    }
    add.innerHTML = count
}