const db=firebase.firestore();
const loadData=()=>{
    $('#table-body').empty();

    db.collection('orders')
        .get()
        .then((recodes)=>{
            recodes.forEach((result)=>{
                const data=result.data();
                const row=
                    `
                    <tr>
                    <td>${result.id}</td>
                    <td>${data.customer.name}</td>
                    <td>${data.orderDate}</td>
                    <td>${data.totalCost}</td>
                    <td>
                    <button class="btn btn-dark btn-sm col-12" onclick="printData('${result.id}')">Print</button>
                    </td>
                    </tr>      
                    `
                $('#table-body').append(row);
            });

        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        })
}
const printData=(id)=>{
window.open(`order-Details-page.html?id=${id}`,"_blank");

}