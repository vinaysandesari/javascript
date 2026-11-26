const URL="http://localhost:3000/products";
let div=document.createElement("div");
div.id="main";

async function fetchData() {
    let res=await fetch(URL);
    let data=await res.json();
    showData(data);
    
}

function showData(data){
    data.forEach(ele => {
        let item=document.createElement("div");
        item.className = "card";
            item.innerHTML = `
        <h3>Id: ${ele.id}</h3>
        <h4>Name: ${ele.name}</h4>
        <img src="${ele.image}" width="100">
        <button>Click here</button>
    `;

    div.append(item);

    });
}
document.body.append(div)
fetchData();