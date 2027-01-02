const data = {
    "enabled" : true,
    "links" : {
        "https://github.com/Zombro01/Replace-That-Element/raw/main/media/google.gif" : "https://github.com/Zombro01/Replace-That-Element/blob/main/media/example.png?raw=true",
        "abc" : "hello",
        "doreme" : "https://example.com",
        "42121" : "https://hexadec.fyi"
    }
}

async function loop() {
    // setup storage!
    // data = await chrome.storage.local.get(["enabled", "links"]);

    enabled = document.getElementById("Enable").checked

    keys = Object.keys(data.links)


    // Clear old table and add top bar
    document.getElementById("fill").innerText = "";
    document.getElementById("fill").innerHTML += '<tr><th class="top">Original</th><th class="top">Override</th><th class="top">Delete</th></tr>\n';

    // Fill table with all the links and stuff
    for (x of keys) {
        const dis = x;
        const dat = data.links[x];

        const info = '<tr><th>'+dis+'</th><th>'+dat+'</th><th><button class="delete">Delete</button></th></tr>';

        document.getElementById("fill").innerHTML += info + "\n";
        
        button = document.getElementsByClassName("delete")

        for (let i = 0; i < button.length; i++) {
            button[i].onclick = () => del(keys[i]);
        }

    }

    // Update storage
    await chrome.storage.local.set(
        {
            "enabled" : enabled,
            "links" : data.links
        }
    );

    setTimeout(loop, 1000)
}

function del(id) {
    document.getElementById("Title").innerText = "Removed override for:";
    document.getElementById("LOR").innerText = id;
    delete data.links[id]
}

async function add(orgin, override) {

}


loop();