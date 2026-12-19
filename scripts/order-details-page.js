const db=firebase.firestore();
let id=undefined;
const loadData=()=>{
const parms={} ;
// const queryParameters=window.location.search.substring(1);
// const arr=queryParameters.split("&");
    const queryParameters=new URLSearchParams(window.location.search);
     id=queryParameters.get('id');

    db.collection('orders')
        .doc(id)
        .get()
        .then((response)=>{
            if(response.exists){
                const data=response.data()
                //===============Order Data=============
                const row1=
                    `
                    <tr>
                    <td>${id}</td>
                    <td>${data.orderDate}</td>
                    <td>${data.totalCost}</td>
                    </tr>
                    
                    `
                $("#order-table-body").append(row1);

                //===============customer Data=============
                const row2=
                    `
                    <tr>
                    <td>${data.customer.id}</td>
                    <td>${data.customer.name}</td>
                    <td>${data.customer.address}</td>
                    <td>${data.customer.salary}</td>
                    </tr>
                    
                    `
                $("#customer-table-body").append(row2);

                //===============Product Data=============
                data.items.forEach((items)=>{
                    const row3=
                        `
                    <tr>
                    <td>${items.code}</td>
                    <td>${items.description}</td>
                    <td>${items.unitPrice}</td>
                    <td>${items.qty}</td>
                    <td>${items.TotalCost}</td>
                    </tr>
                    
                    `
                    $("#product-table-body").append(row3);
                })
                print();
            }
        })

}