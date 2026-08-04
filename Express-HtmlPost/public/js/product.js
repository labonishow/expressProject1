function handleFormSubmit(event){
    event.preventDefault();
    console.log("submit form")
    const product = event.target.productName.value;
    const obj = {
        "productName":product
    }

    axios.post("http://localhost:3000"+"/api/products",obj).then((result)=>{
        console.log("value returned from post:"+ result.data.value);
    })

}