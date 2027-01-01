console.log("loaded RTP")


async function init() {
    // setup storage!
    data = await chrome.storage.local.get(["enabled", "links"]);

    if (data.enabled === undefined) {
        await chrome.storage.local.set({
            "enabled" : true,
            "links" : {"*" : "https://github.com/Zombro01/Replace-That-Element/blob/main/media/example.png?raw=true"}
        }
        );
        
    }
    data = await chrome.storage.local.get(["enabled", "links"]);
    loop();
}


function loop() {
    
    if (!data.enabled) {

        setTimeout(loop, 5000)
        return;
    }

    let nominal = document.images; // get all images

    for (const x of nominal) { // loop through all images
        src = x.getAttribute("src");

        console.log(src + "  |  " + data.links[src]);
        if (data.links[src] && data.links[src] !== src``) {
            x.removeAttribute("srcset");
            x.src = data.links[src];
        } else if (data.links["*"] && x.src)
            x.removeAttribute("srcset");
            x.src = data.links["*"];
    }

    setTimeout(loop, 333);
    
}


init();
