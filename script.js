const baseURL = "https://swapi.py4e.com/api/"

const people = document.getElementsByClassName("people")
const starships = document.getElementsByClassName("starships")
const planets = document.getElementsByClassName("planets")


function populateStartingPage() {
    startFetching("people")
    startFetching("starships")
    startFetching("planets")
}

function startFetching(string) {
    fetch(`${baseURL}${string}`)
    .then((response) => response.json())
    .then((data)=> {
        document.getElementsByClassName(string)[0].innerHTML = data.count
        console.log(data)
    })
}

populateStartingPage()

