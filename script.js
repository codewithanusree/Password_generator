function togglepassword() {
    let x = document.getElementById("pw");
    if(x.type === "password")
    {
        x.type = "text";
    }
    else{
        x.type = "password";
    }
}
function generate_pw()
{
    const allowedChars = "abcdefghojklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXY1234567890!@#$%^&*_+=?/";
    
    let password =  "";

    for(let i = 0 ; i < 8 ; i++)
    {
        const randomIndex = Math.floor(Math.random()*8) ;
        password += allowedChars[randomIndex];
    }

    document.getElementById("pw").value = password;

}