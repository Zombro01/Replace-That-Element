

function loop() {
    links = chrome.storage.local.get(["links"]);

    console.log(links)
    
    fill = document.getElementById("links");
    fill.innerHTML = "";
    for (x of links) {
        fill.innerHTML += x;
    }

    setTimeout(loop, 1000);
}