let settingsBtn = document.getElementsByClassName("settingsBtn")[0]
let closeBtn = document.getElementsByClassName("closeBtn")[0]
let overlay = document.getElementsByClassName("overlay")[0]
let settingsContainer = document.getElementsByClassName("settingsContainer")[0]

// console.log("settingsBtn", settingsBtn);

settingsBtn.addEventListener("click", (e) => {
    // console.log("e",e);
    // console.log("settings");
    overlay.style.display = "flex"
    setTimeout(() => {
        settingsContainer.classList.add("open")
    }, 0);
})


closeBtn.addEventListener("click", (e) => {
    // console.log("e",e); 
    // console.log("close");

    settingsContainer.classList.remove("open")

    setTimeout(() => {
        overlay.style.display = "none"
    }, 500);

})


overlay.addEventListener("click", (e) => {
    // console.log("e",e);
    // console.log("overlay");
    // console.log(overlay.classList);
    if (e.target.classList.contains("overlay")) {
        settingsContainer.classList.remove("open")

        setTimeout(() => {
            overlay.style.display = "none"
        }, 500);
    }
    else {
        // console.log("false");
    }
})



let colorSectorDark = document.getElementsByClassName("colorSectorDark")[0]
let colorSectorBright = document.getElementsByClassName("colorSectorBright")[0]


// Get the hex value of --color4 from :root
const initialColorDark = getComputedStyle(document.documentElement).getPropertyValue('--color4').trim();

let initialColorBright
if(document.querySelector('.bright-mode')){
    initialColorBright = getComputedStyle(document.querySelector('.bright-mode')).getPropertyValue('--color1').trim();
}

// Set it as the value of the input
colorSectorDark.value = initialColorDark;
colorSectorBright.value = initialColorBright;


console.log("initialColorDark", initialColorDark);
console.log("initialColorBright", initialColorBright);


colorSectorDark.addEventListener("change", (e)=>{
    const root = document.documentElement;
    const selectedColorDark = e.target.value;
    root.style.setProperty('--color4', selectedColorDark);

}) 

// colorSectorBright.addEventListener("change", (e)=>{
//     const brightModeElement = document.querySelector('.bright-mode');
//     const selectedColorBright = e.target.value;

//     console.log("selectedColorBright", selectedColorBright);

//     if (brightModeElement) {
//         brightModeElement.style.setProperty('--color1', selectedColorBright);
//     }
// }) 

colorSectorBright.addEventListener("change", (e) => {
    const selectedColorBright = e.target.value;
    document.getElementById('brightModeStyleOverrides').textContent = `
      .bright-mode {
        --color1: ${selectedColorBright};
      }
    `;
});


const ModeToggleSwitch = document.getElementById('ModeToggleSwitch');

if (ModeToggleSwitch.checked) {
    document.body.classList.add('bright-mode');
}

ModeToggleSwitch.addEventListener("change", () => {
    document.body.classList.toggle('bright-mode');
})
