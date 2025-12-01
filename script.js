"use strict";

const inputBox = document.querySelector(".inputBox");
const btnCheck = document.querySelector(".btnCheck");
const curPlace = document.querySelector(".place");
const curDate = document.querySelector(".date");
const curTime = document.querySelector(".time");
const temp = document.querySelector(".temperature");
const mainContainer = document.querySelector(".main__container");
const weatherContainer = document.querySelector(".weather__container");
const wrapper = document.querySelector(".card__wrapper");
const errInfo = document.querySelector(".sample");
const titleEl = document.querySelector(".title");

//storing
const savedData = () => {
  localStorage.setItem("weatherInfo", wrapper.innerHTML);
};
const loadData = () => {
  const saved = localStorage.getItem("weatherInfo");
  if (saved) wrapper.innerHTML = saved;

  const savedCondition = localStorage.getItem("weatherCondition");
  if (savedCondition) {
    const fakeData = {
      current: {
        condition: {
          text: savedCondition,
        },
      },
    };
    colourChanger(fakeData);
  }
};

document.addEventListener("DOMContentLoaded", loadData);

const renderCard = function (data) {
  //formatting date and time
  wrapper.innerHTML = " ";
  const dataStr = data.location.localtime;
  const [date, time] = dataStr.split(" ");
  const dateObj = new Date(date);
  const [day, month, curDate] = String(dateObj).split(" ");
  //time

  const convertTo12Hour = function (timeStr) {
    const [hour, minute] = timeStr.split(":").map(Number);
    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;
    return `${hour12}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const currentTime = convertTo12Hour(time);

  let html = `<div class="weather__container ">
            <p class="date">${day},${curDate} ${month}</p>

            <div class="temp__container">
                <h1 class="temperature">${data.current.temp_c}&deg;C</h1>
               <p class="weather__text">${data.current.condition.text}</p>
            </div>

            <div class="weather__emoji emoji">
            <img src="${data.current.condition.icon}" alt="weather-img">
            </div>

           <div class="data-time__container">
             
               <p class="place">${data.location.name},${data.location.country}</p>
               <p class="time">${currentTime}</p>

           </div>
        
        </div>
        `;

  wrapper.insertAdjacentHTML("beforeend", html);
  savedData();
};
//clicking button
btnCheck.addEventListener("click", function (e) {
  e.preventDefault();
  const inputPlace = inputBox.value;
  if (!inputPlace) {
    wrapper.innerHTML = "";
    errInfo.textContent = "Please input any value!⚠️";
    return;
  }

  fetch(
    `https://api.weatherapi.com/v1/current.json?key=2353168dc8e040128d455827250607&q=${inputPlace}`
  )
    .then((res) => {
      if (!res.ok)
        throw new Error("Cant find your place⚠️,Try different places! ");

      return res.json();
    })
    .then((data) => {
      colourChanger(data);
      renderCard(data);
      errInfo.textContent = "";
      localStorage.setItem(
        "weatherCondition",
        data.current.condition.text.toLowerCase()
      );
    })
    .catch((err) => {
      wrapper.innerHTML = "";
      errInfo.textContent = err.message;
      //  console.log(`${err.message}❌`);
    });
});

const colourChanger = function (data) {
  const conditionTxt = data.current.condition.text.toLowerCase().trim();
  mainContainer.classList.remove(
    "weather--sunny",
    "weather--mist",
    "weather--partlycloudy",
    "weather--rain--thunder",
    "weather--default"
  );

  console.log(conditionTxt);

  if (conditionTxt === "sunny") {
    mainContainer.classList.add("weather--sunny");
    titleEl.style.color = "#074265";
  } else if (conditionTxt === "mist") {
    mainContainer.classList.add("weather--mist");
    titleEl.style.color = "white";
  } else if (conditionTxt === "partlycloudy") {
    mainContainer.classList.add("weather--partlycloudy");
    titleEl.style.color = "#074265";
  } else if (
    conditionTxt.includes("rain") ||
    conditionTxt.includes("thunder")
  ) {
    mainContainer.classList.add("weather--rain--thunder");
    titleEl.style.color = "white";
  } else {
    mainContainer.classList.add("weather--default");
    titleEl.style.color = "#074265";
  }
};

// const mp = new Promise(function (resolve, reject) {
//   if (Math.random() > 0.5) {
//     setTimeout(() => {
//       resolve("success");
//     }, 1500);
//   } else {
//     reject("Failure!");
//   }
// });
// mp.then((res) => console.log(res)).catch((err) => console.log(err));



/////////////////////////
// const getUserInfo = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     const user = { id: 101, name: "Manju", age: 21 };
//     if (user.id > 100) {
//       console.log("yes!");
//       resolve(user);
//     } else {
//       reject("invalid iD");
//     }
//   }, 2000);
// });

// getUserInfo
//   .then((user) => {
//     console.log(user);
//     console.log(user.id);
//   })
//   .catch((err) => {
//     console.log("Error:", err);
//   });

///////////////////////////
/////////////////////////////////////////
/////////////////////////

// function getUser() {
//   return new Promise(function (resolve, reject) {
//     setTimeout(() => {
//       resolve({ id: 100, name: "manju", age: 44 });
//     }, 1000);
//   });
// }

// function getPost(userid) {
//   return new Promise(function (resolve, reject) {
//     setTimeout(() => {
//       resolve(["Post1", "Post2"]);
//     }, 1000);
//   });
// }

// getUser()
//   .then(user => getPost(user.id))
//   .then(post => console.log("Get Post:" + post))
//   .catch(err=>console.log(err));



  // try{
  //   let y=2;
  //   const z=8;
  //   z=10;
  // }
  // catch(err){
  //   alert(err.message);
  // }
  //////////////////////////////////////////////////////////////////
  ////////////////////////More pratice


  // Task:
// Create a Promise that resolves with an object: { name: "Manju", age: 21 }
// If age >= 18 → resolve
// Else → reject with "Underage!"
// Add a 1.5 second delay

const mp2=new Promise((resolve,reject)=>{
  const info={ name: "Manju", age: 4 };
   setTimeout(()=>{
if(info.age>=18){
    resolve(info)
  }
  else{
    reject("underAge!")
  }
   },1500)
   
})
mp2.then(res=> console.log(res)).catch(err=>console.error(err))


// Task:
// Create a Promise that resolves with: { name: "Manju", favColor: "blue" }
// After 2s, print just the favColor using `.then()`
// If favColor is not "blue", reject with "Color not found"

const mp3=new Promise((resolve,reject)=>{
  const favo={ name: "Manju", favColor: "blue" };
  setTimeout(()=>{
    if(favo.favColor==="blue") resolve(favo.favColor)
      else reject('Color not found!')
  },2000)
})
mp3.then(res=> console.log(res)).catch(err=> console.error(err))

// Task:
// Create a function `sayHello()` that returns a Promise
// After 1 second, it resolves with "Hi Manju!"
// Call the function and log the result

function sayHello(){
  return new Promise(function(resolve,reject){
    setTimeout(()=>{
       resolve("Hi manju!")
    },1000)
  })
}
sayHello().then(res=>console.log(res))