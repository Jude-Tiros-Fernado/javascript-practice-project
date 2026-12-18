const db = firebase.firestore();
let orders=[];

const loadAllIds=()=>{
    loadAllCustomerIds();
    loadAllProductIds();
}
const loadAllCustomerIds=()=>{
    $('#customer-id').empty();
    $('#customer-id').append('<option value="">Select customer</option>')

    db.collection('customers')
        .get()
        .then((recodes)=>{
            recodes.forEach((result)=>{
                const option=$('<option></option>').val(result.id).text(result.id);
                $('#customer-id').append(option);
            });
        }).catch((err)=>{
        console.log(err);
        toastr.error(err.message);
    })
}
$('#customer-id').on('change',function (){
    const customerId=$(this).val();

    if(!customerId){
        $('#name, #address, #salary').val('');
        return;
    }

    db.collection('customers')
        .doc(customerId)
        .get()
        .then((response)=>{
            if(response.exists){
                const data=response.data();
                $('#name').val(data.name);
                $('#address').val(data.address);
                $('#salary').val(data.salary);
            }
        })
        .catch((err)=>{
            console.log(err)
            toastr.error(err.message);
        })
})
const loadAllProductIds=()=>{
    $('#product-id').empty();
    $('#product-id').append('<option value="">select Product</option>');

    db.collection('products')
        .get()
        .then((recods)=>{
            recods.forEach((result)=>{
                const option=$('<option></option>').val(result.id).text(result.id);
                $('#product-id').append(option);
            })
        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        })

}
$('#product-id').on("change",function () {
    const productId=$(this).val();

    if(!productId){
        $('#description','#unitPrice','#qtyOnHand').val("");
        return
    }

    db.collection('products')
        .doc(productId)
        .get()
        .then((response)=>{
            if(response.exists){
                const data=response.data();
                $('#description').val(data.description);
                $('#unitPrice').val(data.unitPrice);
                $('#qtyOnHand').val(data.qtyOnHand);
            }
        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        })
})

const addToCart=()=>{
    const unitPrice=Number.parseFloat($('#unitPrice').val());
    const qty=Number.parseInt($('#qty').val());
    const TotalCost=unitPrice*qty;

    const cartObj={
        'code':$('#product-id').val(),
        'description':$('#description').val(),
        'unitPrice':unitPrice,
        'qty':qty,
        'TotalCost':TotalCost
    };

    orders.push(cartObj);

    $('#cart-body').empty();

    orders.forEach(data=>{
        const row=
            `
            <tr>
            <td>${data.code}</td>
            <td>${data.description}</td>
            <td>${data.unitPrice}</td>
            <td>${data.qty}</td>
            <td>${data.TotalCost}</td>
            </tr>
            `;
        $('#cart-body').append(row);
    });
    calculateCost();
}
const calculateCost = () => {
let fulTotal=0;
orders.forEach(data=>{
    fulTotal+=data.TotalCost;
    });
$('#net-Total').val(fulTotal);

}
const placeOrder=()=>{
    const customerId=$('#customer-id').val();
    let obj={
        customer:{
            id:customerId,
            name:$('#name').val(),
            address:$('#address').val(),
            salary:Number.parseFloat($('#salary').val()),
        },
        orderDate:new Date().toISOString().split("T")[0],
        totalCost:Number.parseFloat($('#net-Total').val()),
        items:[]
    }


    orders.forEach(data=>{
        obj.items.push(data)
    });

    db.collection('orders')
        .add(obj)
        .then((response)=>{
            console.log(response);
            toastr.success("Success","order is saved successfully ...!")
        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        });




}