const login = () => {
    const email = $('#email').val();
    const password = $('#password').val();

    firebase
        .auth()
        .signInWithEmailAndPassword(email, password)
        .then((resp) => {
            console.log(resp);
            console.log(resp.user);
            window.location.replace('dashBoard.html')
        
        })
        .catch((err) => {
        console.log(err);

    })

}
const createAnAccount = () => {
    window.location.replace('register.html');
}