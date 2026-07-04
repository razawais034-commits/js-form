var newname = document.getElementById("newname")
var email = document.getElementById("email")
var address = document.getElementById("address")
var password = document.getElementById("password")
var confirmpassword = document.getElementById("confirmpassword")
var contact = document.getElementById("contact")
var submitbtn = document.getElementById("submitbtn")

var check = false;


newname.addEventListener("keypress", function(e){
    submitbtn.disabled = false
    console.log(e.keycode)
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction() //true,false
        if (res == true) {
            Submit()

        }
    }
    
})

//email check :enter key 

email.addEventListener("keypress", function (e) {

    submitbtn.disabled = false
    // if(e.keyCode!=13){
    //     check=false
    // }
    console.log(e.keyCode)
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction() //true,false
        if (res == true) {
            Submit()

        }
    }

})

address.addEventListener("keypress", function(e){
    submitbtn.disabled = false
    console.log(e.keycode)
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction() //true,false
        if (res == true) {
            Submit()

        }
    }
    
})

password.addEventListener("keypress", function (e) {
    console.log(password.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()

        }

    }
})

confirmpassword.addEventListener("keypress", function(e){
    submitbtn.disabled = false
    console.log(e.keycode)
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction() //true,false
        if (res == true) {
            Submit()

        }
    }
    
})

contact.addEventListener("keypress", function (e) {
    console.log(contact.value)
    submitbtn.disabled = false
    if (e.keyCode == 13 && check == false) {
        check = true
        var res = ValidatorFunction()
        if (res == true) {
            Submit()

        }

    }
})


function ValidatorFunction() {

    //check all field jo field empty move on that field

    if (newname.value == "") {
        ShowToastify("enter your name ")
        newname.focus()
        return false

    }
    else if (email.value == "") {
        ShowToastify("enter email address ")
        email.focus()
        return false

    }
     
else if (
    email.value.indexOf("@") < 1 || 
    email.value.indexOf(".") < email.value.indexOf("@") + 2 || 
    email.value.endsWith(".") || 
    email.value.endsWith("@")
) {
    ShowToastify("Enter valid email like abc@gmail.com")
    email.focus()
    return false
}

    else if (address.value == "") {
        ShowToastify("enter your address ")
        address.focus()
        return false

    }
    
    
    else if (password.value == "") {
        password.focus()
        ShowToastify("enter password")
        return false


    }

     else if (password.value.length < 8) {
    ShowToastify("Password must be at least 8 characters");
    password.focus();
    return false;
}

var checkSpecial = false;

for (var i = 0; i < password.value.length; i++) {

    var ascii = password.value.charCodeAt(i);

    if (
        (ascii >= 33 && ascii <= 47) ||
        (ascii >= 58 && ascii <= 64) ||
        (ascii >= 91 && ascii <= 96) ||
        (ascii >= 123 && ascii <= 126)
    ) {
        checkSpecial = true;
    }
}

if (!checkSpecial) {
    ShowToastify("Password must contain at least 1 special character");
    password.focus();
    return false;
}

    else if (confirmpassword.value == "") {
        ShowToastify("enter confirm password ")
        confirmpassword.focus()
        return false

    }

    else if (password.value !== confirmpassword.value) {
    ShowToastify("Password aur Confirm Password not match")
    confirmpassword.focus()
    return false
}
   


    else if (contact.value == "") {
        contact.focus()
        ShowToastify("enter contact no")
        return false
    }
    return true
}

 

function ShowToastify(message) {
    Toastify({
        text: message,
        duration: 3000,
        // close: true,
        gravity: "bottom",
        position: "right",
        stopOnFocus: false,
        style: {
            background: "linear-gradient(to right, #0000ff, #96c93d)",
        },
    }).showToast();

    setTimeout(function () {
        submitbtn.disabled = false
        check = false
    }, 3000)

}

function Submit() {
    submitbtn.disabled = true
    console.log(name.value)
    var res = ValidatorFunction()
    if (res == true) {
        ShowToastify("Submit Your Form")
        newname.value = ""
        email.value =""
        address.value = ""
        password.value =""
        confirmpassword.value = ""
        contact.value =""
        newname.focus()
    }
}