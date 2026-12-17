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
            toastr.success('customer added', 'success..!')
            console.log(response);
            loadCustomers();
        }).catch((err) => {
        console.log(err);
    });

}
const loadCustomers=()=>{
    const firestore=firebase.firestore();
    firestore
        .collection("customers")
        .get().then((result)=>{
            $('#table-body').empty();
            result.forEach((records)=>{
                const data=records.data();
                const row=
                    `<tr>
                        <td>${records.id}</td>
                        <td>${data.name}</td>
                        <td>${data.address}</td>
                        <td>${data.salary}</td>
                         <td>
            <button class="btn btn-danger btn-sm" onclick="deleteData('${records.id}')">Delete</button> 
            <button class="btn btn-success btn-sm" onclick="updateData('${records.id}')">Update</button>
                           </td>

                    </tr>`
                ;
                $('#table-body').append(row)


            });
    });
};

let customerId;
const updateData=(id)=>{
    customerId=id;

    const firestore=firebase.firestore();
    firestore
        .collection('customers')
        .doc(customerId)
        .get()
        .then((response)=>{
            if (response.exists){
                const data = response.data();
                $('#name').val(data.name);
                $('#address').val(data.address);
                $('#salary').val(data.salary);
            }

        })
}

const updateRecodes=()=>{
    if(customerId){
        const firestore=firebase.firestore();
        firestore
            .collection("customers")
            .doc(customerId)
            .update({
                name:$('#name').val(),
                address:$('#address').val(),
                salary:$('#salary').val()
            }).then(()=>{
            toastr.success('customer updated', 'success..!')
            customerId=undefined;
            loadCustomers();
        })
    }
}



const deleteData=(id)=>{
    if(confirm("Are you sure ?")){
        const firestore=firebase.firestore();
        firestore
            .collection('customers')
            .doc(id)
            .delete()
            .then(()=>{
                toastr.success('Deleted!', 'success..!')
                customerId=undefined;
                loadCustomers();
            })
    }
}

