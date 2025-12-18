let planets = [] // All planets
let currentPlanets = []
let planetList = [] // Dom collection

resultNb = document.getElementsByClassName("result-nb")

const allPlanets = document.getElementsByClassName("allPlanets")
const planetDetails = document.getElementsByClassName("planetDetails")
const populationSelect = document.getElementsByClassName("populationSelect")
const populationOption = document.getElementsByClassName("populationOption")

Array.from(populationOption).forEach((option)=> {
    option.addEventListener("click", populationRange)
})

function populationRange(e) {
    let tempPlanetsPop = []
    let populationIndex = Array.from(populationOption).indexOf(e.target)
    if(populationIndex == 1) {
        tempPlanetsPop = planets.filter(planet => planet.population <= populationOption[populationIndex].value)
    } else if(populationIndex == 0) {
            currentPlanets = planets
            allPlanets[0].innerHTML = ""
            addNameAndTerrain(planets)
            givePlanetDetailsDom()
            return
    } else if(populationIndex == Array.from(populationOption).length - 1) {
        tempPlanetsPop = planets.filter(planet => planet.population >= populationOption[populationIndex].value)
    } else {
        tempPlanetsPop = planets.filter(planet => planet.population >= populationOption[populationIndex - 1].value && planet.population <= populationOption[populationIndex])
    }

    currentPlanets = tempPlanetsPop


    allPlanets[0].innerHTML = ""
    addNameAndTerrain(tempPlanetsPop)
    givePlanetDetailsDom()
}

function givePlanetDetailsDom() {
        planetList = document.getElementsByClassName("planet")
        Array.from(planetList).forEach((element) => {
            element.addEventListener("click", getPlanetDetails)
        })
}

async function populatePlanets() {
    let array = await getPlanets()
    addNameAndTerrain(array)
    givePlanetDetailsDom()
}

async function getPlanets() {
    
    let response = await fetch("https://swapi.py4e.com/api/planets/")
    let data = await response.json()

    planets = planets.concat(data.results)
    let next = data.next

    // When no planet left, next is null 
    while (next !== null) {
        let newResponse = await fetch(next)
        let newData = await newResponse.json()
        planets = planets.concat(newData.results)
        next = newData.next
    }
    currentPlanets = planets
    return planets
}

function addNameAndTerrain(planets) {

    planets.forEach(element => {
        let newDiv = document.createElement("div")
        allPlanets[0].appendChild(newDiv)
        newDiv.classList.add("planet")
        let planetName = document.createElement("p")
        let textNode = document.createTextNode(element.name)
        planetName.appendChild(textNode)

        let planetTerrain = document.createElement("p")
        let terrainNode = document.createTextNode(element.terrain)
        planetTerrain.appendChild(terrainNode)
        newDiv.appendChild(planetName)
        newDiv.appendChild(planetTerrain)
    });
}

function getPlanetDetails (e) {
            planetDetails[0].innerHTML = ""
            let planetIndex = Array.from(planetList).indexOf(e.target)
            let planetName = document.createElement("h1")
            let planetNameNode = document.createTextNode(currentPlanets[planetIndex].name)
            planetName.appendChild(planetNameNode)

            let planetPopulation = document.createElement("p")
            let planetPopulationNode = document.createTextNode(`Population : ${currentPlanets[planetIndex].population}`)
            planetPopulation.appendChild(planetPopulationNode)

            planetDetails[0].appendChild(planetName)
            planetDetails[0].appendChild(planetPopulation)

            
            //
            let planetDetailsContainer = document.createElement("div")
            planetDetails[0].appendChild(planetDetailsContainer)

            let planetDiameterDiv = document.createElement("div")
            planetDetailsContainer.appendChild(planetDiameterDiv)
            let planetDiameterImg = document.createElement("img")
            planetDiameterDiv.appendChild(planetDiameterImg)
            let planetDiametertitle = document.createElement("h3")
            let planetDiametertitleNode = document.createTextNode("Diamètre")
            planetDiametertitle.appendChild(planetDiametertitleNode)
            planetDiameterDiv.appendChild(planetDiametertitle)
            let planetDiameterInfo = document.createElement("p")
            let planetDiameterInfoNode = document.createTextNode(currentPlanets[planetIndex].diameter)
            planetDiameterInfo.appendChild(planetDiameterInfoNode)
            planetDiameterDiv.appendChild(planetDiameterInfo)

            let planetClimateDiv = document.createElement("div")
            planetDetailsContainer.appendChild(planetClimateDiv)
            let planetClimateImg = document.createElement("img")
            planetClimateDiv.appendChild(planetClimateImg)
            let planetClimatetitle = document.createElement("h3")
            let planetClimatetitleNode = document.createTextNode("Climate")
            planetClimatetitle.appendChild(planetClimatetitleNode)
            planetClimateDiv.appendChild(planetClimatetitle)
            let planetClimateInfo = document.createElement("p")
            let planetClimateInfoNode = document.createTextNode(currentPlanets[planetIndex].climate)
            planetClimateInfo.appendChild(planetClimateInfoNode)
            planetClimateDiv.appendChild(planetClimateInfo)

            let planetGravityDiv = document.createElement("div")
            planetDetailsContainer.appendChild(planetGravityDiv)
            let planetGravityImg = document.createElement("img")
            planetGravityDiv.appendChild(planetGravityImg)
            let planetGravitytitle = document.createElement("h3")
            let planetGravitytitleNode = document.createTextNode("Gravity")
            planetGravitytitle.appendChild(planetGravitytitleNode)
            planetGravityDiv.appendChild(planetGravitytitle)
            let planetGravityInfo = document.createElement("p")
            let planetGravityInfoNode = document.createTextNode(currentPlanets[planetIndex].gravity)
            planetGravityInfo.appendChild(planetGravityInfoNode)
            planetGravityDiv.appendChild(planetGravityInfo)

            let planetTerrainDiv = document.createElement("div")
            planetDetailsContainer.appendChild(planetTerrainDiv)
            let planetTerrainImg = document.createElement("img")
            planetTerrainDiv.appendChild(planetTerrainImg)
            let planetTerraintitle = document.createElement("h3")
            let planetTerraintitleNode = document.createTextNode("Diamètre")
            planetTerraintitle.appendChild(planetTerraintitleNode)
            planetTerrainDiv.appendChild(planetTerraintitle)
            let planetTerrainInfo = document.createElement("p")
            let planetTerrainInfoNode = document.createTextNode(currentPlanets[planetIndex].terrain)
            planetTerrainInfo.appendChild(planetTerrainInfoNode)
            planetTerrainDiv.appendChild(planetTerrainInfo)
        }

populatePlanets()