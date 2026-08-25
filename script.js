const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyPXBrGd1XLV-EOMiapYW5LdIHgOi52l1Oif1uf2AFB_zpX9ZFQxZGoaSHtT7hu3D9_sw/exec"

const REQUIRED_LAT = 21.3962291;
const REQUIRED_LON = 81.8925763;
const ALLOWED_RADIUS = 200;
function getDistance(lat1, lon1, lat2, lon2){
    const R = 6371000;

    const dLat = (lat2 - lat1) * Math.PI/180;
    const dLon = (lon2 - lon1) * Math.PI/180;
    const a = 
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1*Math.PI/180)+
    Math.cos(lat2*Math.PI/180)+
    Math.sin(dLon/2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a),Math.sqrt(1-a));

    return R*c;
}

document.getElementById("myForm").addEventListener("submit", function(e){
    e.preventDefault();

    if(!navigator.geolocation){
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        
        function(position){
            const userLat = position.coords.latitude;
            const userLon = position.coords.longitude;

            const distance = getDistance(
                userLat,
                userLon,
                REQUIRED_LAT,
                REQUIRED_LON
            )

            const status = 
            distance <= ALLOWED_RADIUS
            ?"Inside"
            :"Outside"


const data = {
    name: document.getElementById("name").value,
    course: document.getElementById("course").value,
    enroll: document.getElementById("enroll").value,
    sem:document.getElementById("sem").value,
    location:status
};

fetch(SCRIPT_URL, {
    method: "POST",
    body:JSON.stringify(data)
})
.then(()=> {
    alert(
        `Submitted Successfully! & Location: ${status} `
    );
    document.querySelector("form").reset();
})
.catch((err)=>alert("Error:" + err));


},
function(error){
    if (error.code === 1){
        alert("Location Permission denied. ");
    }
    else if(error.code === 2){
        alert("Unable to get your location. ");
    }
    else if(error.code === 3){
        alert("Location request timed out.")
    }
    else{
        alert("Location error. ");
    }
},
{
    enableHighAccuracy:true,
    timeout: 10000,
    maximumAge: 0
}

);
});
