let productId;
const db = firebase.firestore();
function product(description,unitPrice,qtyOnHand) {
    this.description=description;
    this.unitPrice=unitPrice;
    this.qtyOnHand=qtyOnHand;
}

const getFormData=()=>{
    const description=$("#description").val();
    const unitPrice=Number($("#unitPrice").val());
    const qtyOnHand=Number($("#qtyOnHand").val());
    return {
        description:description,
        unitPrice:unitPrice,
        qtyOnHand:qtyOnHand
    };
}

function clearFrom() {
    productId=undefined;
    $('#description,#qtyOnHand,#unitPrice').val('');
}

const createProduct=()=>{
    const product=getFormData();

    if (product.description===""){
        toastr.error("Description is  required..");
        return;
    }
    if (product.unitPrice<0 ||  product.unitPrice==0){
        toastr.error("Enter a valid unit Price please...");
        return;
    }
    if (product.qtyOnHand<0){
        toastr.error("Enter a valid Qty ...");
        return;
    }

    db.collection('products')
        .add(product)
        .then(()=>{
            toastr.success("Product added successfully...");
            clearFrom();

        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message, 'error..!');
        });

}
const loadAllProducts=()=>{
    db.collection('products')
        .get()
        .then((result)=>{
            $('#tbl-product').empty();

            result.forEach((recode)=>{
                const data=recode.data();
                const row=$(`
                    <tr>
                    <td>${recode.id}</td>
                    <td>${data.description}</td>
                    <td>${data.unitPrice}</td>
                    <td>${data.qtyOnHand}</td>
                    <td>
                     <button class="btn btn-danger btn-sm" onclick="deleteData('${recode.id}')">Delete</button>|
                    <button class="btn btn-success btn-sm" onclick="updateData('${recode.id}')">update</button>
                        </td>                      
                    </tr>
                `);
                $('#tbl-product').append(row);
            });
        })
        .catch((err)=>{
            console.log(err)
        })
}
const deleteData=(id)=>{
    if(confirm("Are you sure ?")){
        db.collection('products')
            .doc(id)
            .delete()
            .then(()=>{
                toastr.success('Deleted!', 'success..!')
                productId=undefined;
                loadAllProducts();
            })
            .catch((err)=>{
                console.log(err)
                toastr.error(err.message);
            })
    }
}
const updateData=(id)=>{
    productId=id;
    db.collection('products')
        .doc(productId)
        .get()
        .then((result)=>{
            if(result.exists){
                let data=result.data();
                $('#description').val(data.description);
                $('#unitPrice').val(data.unitPrice);
                $('#qtyOnHand').val(data.qtyOnHand);

            }
        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        })
}
const updateProductRecodes=()=>{
    const product=getFormData();
    if(!productId){
        toastr.error("Please select the Product First..")
        return
    }
    db.collection('products')
        .doc(productId)
        .update(product)
        .then(()=>{
            toastr.success('Product updated', 'success..!');
            clearFrom();
            productId=undefined;
            loadAllProducts();
        })
        .catch((err)=>{
            console.log(err);
            toastr.error(err.message);
        })


}