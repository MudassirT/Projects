document.addEventListener("DOMContentLoaded",function(){
    let inputField = document.querySelector("input");
    let searchButton = document.querySelector("button");
    let easyDiv = document.querySelector(".states-circle1");
    let mediumDiv = document.querySelector(".states-circle2");
    let hardDiv = document.querySelector(".states-circle3");
    let easyPara = document.querySelector("#easyPara");
    let mediumPara = document.querySelector("#mediumPara");
    let hardPara = document.querySelector("#hardPara");
    let errorPara = document.querySelector("#errorPara")

    searchButton.addEventListener("click",function(){
        let inputValue = inputField.value
        filterName(inputValue)
    })
    try{
        searchButton.disabled = true
        searchButton.textContent = "Searching..."
    }catch{
        console.error("Name Does Not Exist")
    }finally{
        searchButton.disabled = false
        searchButton.textContent = "Search"
    }
    async function apiFetch(userName) {
    let reponse = await fetch(`https://leetcode-stats-api.herokuapp.com/${userName}`)
    let result = await reponse.json()
    let easySolve = result.easySolved
    let mediumSolve = result.mediumSolved
    let hardSolve = result.hardSolved
    let totalEasy = result.totalEasy
    let totalMedium = result.totalMedium
    let totalHard = result.totalHard
    states(easySolve,mediumSolve,hardSolve,totalEasy,totalMedium,totalHard)
    }
    function states(easys,mediums,hards,teasy,tmedium,thard) {
        let easyPer = (easys/teasy)*100
        easyDiv.style.setProperty("--progress-degree",`${easyPer}%`)
        easyPara.textContent = `${easys}/${teasy}`
        let mediumPer = (mediums/tmedium)*100
        mediumDiv.style.setProperty("--progress-degree",`${mediumPer}%`)
        mediumPara.textContent = `${mediums}/${tmedium}`
        let hardPer = (hards/thard)*100
        hardDiv.style.setProperty("--progress-degree",`${hardPer}%`)
        hardPara.textContent = `${hards}/${thard}`
    }
    function filterName (Name){
        if(Name.trim()==""){
            alert("Name Does Not Define");
            return false
        }
        let  usernameRegex = /^[a-zA-Z0-9_-]{3,16}$/;
        if(!usernameRegex.test(Name)){
            alert("UserName Does Not Exist");
            return false
        }else{
        apiFetch(Name)
        }
    }
})

