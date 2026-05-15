async function loadData(){
    try{
        const rest = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await rest.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

loadData();