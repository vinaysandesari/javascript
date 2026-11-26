const URL="https://fakestoreapi.com/products";

async function fetchData() {
    let res=await fetch(URL);
    let data=await res.json();
    showData(data)
    
}

function showData(data){
    let contt=document.getElementsByClassName("container")[0];
    data.forEach(ele => {
        let item=document.createElement("div");
        item.innerHTML = `
            <p>ID: ${ele.id}</p>
            <h3>Title: ${ele.title}</h3>
            <p>Category: ${ele.category}</p>
            <p>Price: ${ele.price}</p>
            <img src="${ele.image}" width="100">
        `
        contt.appendChild(item)
        
    });
}
fetchData();