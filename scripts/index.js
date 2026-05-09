let scheduleETODict = {} //e
let scheduleRETODict = {} //f
let schedulteATODict = {} //g
let altitudeMEFDict = {} //h
let altiduteCruiseDict = {} //i
let checkpointDict = {} //j
let checkpointFrequentieDict = {} //k
let headingVariationDict = {} //m
let windWDict = {} //p
let windVelocityDict = {} //q
let directionDict = {} //r
let distanceIntervalDict = {} //s

let leg = []

const TAS = 105

// functies aanmaken
function calculateHeadingWCA(windWDict, directionDict, windVelocityDict, TAS) {
    let radians = (windVelocityDict*Math.sin((directionDict - (windWDict - 180))*Math.PI/180)) / TAS
    let headingWCA = Math.asin(radians)*180/Math.PI;
    return headingWCA
}

function calculateHeadingTH(headingWCA, directionDict){
    let headingTH = 2
    if ((headingWCA + directionDict) > 360){
        headingTH = headingWCA + directionDict - 360
    }
    else if ((headingWCA + directionDict) < 0){
        headingTH = headingWCA + directionDict + 360
    }
    else {
        headingTH = headingWCA + directionDict
    }
    return headingTH
}

function calculateHeadingMH(headingVariationDict, headingTH){
    let headingMH = 2
    if ((headingTH - headingVariationDict) > 360){
        headingMH = headingTH - headingVariationDict - 360
    }
    else if ((headingTH - headingVariationDict) < 0){
        headingMH = headingTH - headingVariationDict + 360
    }
    else {
        headingMH = headingTH - headingVariationDict
    }
    return headingMH
}

function calculateGroundSpeed(headingWCA, windWDict, windVelocityDict, directionDict, TAS){
    let groundSpeed = 4
    delta = windWDict - directionDict
    if ((delta) == 0 || Math.abs(delta) == 360){
        console.log("0 or 360")
        groundSpeed = TAS - windVelocityDict
    }
    else if ((delta) == -180 || Math.abs(delta) == 180){
        console.log("-180 or 180")
        groundSpeed = TAS + windVelocityDict
    }
    else if ((delta > 180 && delta < 360) || (delta < 0 && delta > -180)) {
        groundSpeed = TAS * Math.sin(((-delta - Math.abs(headingWCA)) * Math.PI) / 180) / Math.sin((-delta * Math.PI) / 180)
        console.log("higher then 360 or lower then -180")
    }
    else {
        groundSpeed = TAS * Math.sin(((delta - Math.abs(headingWCA)) * Math.PI) / 180) / Math.sin((delta * Math.PI) / 180)
        console.log("everything else")
    }
    return groundSpeed
}


// functies aanroepen
let headingWCA = calculateHeadingWCA(190, 180, 5, TAS)
console.log(Math.round(headingWCA, 0))

let headingTH = calculateHeadingTH(headingWCA, 180)
console.log(Math.round(headingTH, 0))

let headingMH = calculateHeadingMH(2, headingTH)
console.log(Math.round(headingMH, 0))

let groundSpeed = calculateGroundSpeed(headingWCA, 190, 5, 180, TAS)
console.log(Math.round(groundSpeed, 0))