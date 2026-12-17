const alreadyHaveAnAccount=() => {
    window.location.replace("login.html");
}
const register=()=>{
    const email=$('#email').val();
    const password=$('#password').val();

    console.log(email,password);

    if(!email || !password){
        alert("enter the email and password ");
        return;
    }
        firebase
        .auth()
        .createUserWithEmailAndPassword(email,password)
        .then((cred)=>{
            
            console.log(cred);
            console.log(cred.user);
            
        })
        .catch((err)=>{
            console.log(err);
        })
    
    

}