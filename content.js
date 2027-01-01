console.log("loaded RTP")
let kr = false

// setup storage!
if (chrome.storage.local.get()) {
    await chrome.storage.local.set(["https://github.com/Zombro01/Replace-That-Element/raw/main/media/google.gif", ""]);
}


let replacement = {
    "media/scary-dog.jpg" : "https://community-images.youtooz.com/community-production-images-original/bg:fff,f:jpg,fit:cover,h:600,q:60,w:600!72a8/artist-design/13/e4ce7efefb2dac6d",
    "media/window-dog.jpg" : "media/rat.gif",
    "*" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2qDH8NxSospy1Gx6LPBZpxogR0FEGGLaru4gcxYcHCQ&s=10"
    };



function loop() {
    let nominal = document.images; // get all images

    for (const x of nominal) { // loop through all images
        src = x.getAttribute("src");

        console.log(src + "  |  " + replacement[src]);
        if (replacement[src] && replacement[src] !== src``) {
            x.removeAttribute("srcset");
            x.src = replacement[src];
        } else if (replacement["*"] && x.src)
            x.removeAttribute("srcset");
            x.src = replacement["*"];
    }

    if (kr) {
        kr = false;
        return
    }
    setTimeout(loop, 30);
    
}

loop();