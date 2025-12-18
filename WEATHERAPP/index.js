let button=document.getElementById("btn");
let result=document.getElementById("result");
button.addEventListener("click",()=>{
    let input=document.getElementById("input").value;
    let apikey="4eac3b4f9b5c25030d91d54bf550a28e"
    let api=`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apikey}&units=metric`
    fetch(api)
    .then(x=>x.json())
    .then(y=>{
        if(y.cod==="404"){
            result.innerHTML="<h2>CITY NOT FOUND😒</h2>"

        }
        else{
            result.innerHTML=`<h2>${y.name},${y.sys.country}</h2>
            <p>Temperature: ${y.main.temp}</p>
            <p>Description:${y.weather[0].description}</p>
            <p>Wind speed:${y.wind.speed}</p>`
        }
    })
    .catch(err=>console.log(err))
})