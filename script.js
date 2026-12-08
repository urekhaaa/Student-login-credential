 
function validateLogin()
{
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    var message = document.getElementById("message");

    if (username == "" || password == "")
    {
        message.style.color = "red";
        message.innerHTML = "Please enter all details!";
        return false;
    }

    else
    {
        message.style.color = "green";
        message.innerHTML = "Login details entered successfully!";
        return false;
    }
}
