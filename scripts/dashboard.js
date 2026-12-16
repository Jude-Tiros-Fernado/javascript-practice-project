function Customer(name,address,salary) {
    this.name = name;
    this.address = address;
    this.salary = salary;
}

createCustomer = () => {
    const temCustomer = new Customer(
        $('#name').val(),
        $('#address').val(),
        $('#salary').val(),
    );

    const database = firebase.firestore();
    database
        .collection('customers')
        .add({...temCustomer})
        .then((response) => {
            console.log(response);
        }).catch((err) => {
            console.log(err);        
        });
    
}