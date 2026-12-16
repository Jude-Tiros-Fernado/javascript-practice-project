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
const loadCustomers=()=>{
    const firestore=firebase.firestore();
    firestore
        .collection("customers")
        .get().then((result)=>{
            result.forEach((records)=>{
                const data=records.data();
                const row=
                    `<tr>
                        <td>${records.id}</td>
                        <td>${data.name}</td>
                        <td>${data.address}</td>
                        <td>${data.salary}</td>
                         <td>
            <button class="btn btn-danger btn-sm" onclick="deleteData(${records.id})">Delete</button> 
            <button class="btn btn-success btn-sm" onclick="updateData(${records.id})">Update</button>
                           </td>

                    </tr>`
                ;
                $('#table-body').append(row)

            });
    });
};
const updateData=(id)=>{

}
const deleteData=(id)=>{

}