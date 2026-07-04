        var names=document.getElementById("name")
        var email=document.getElementById("email")
        var pass=document.getElementById("pass")
        var sub=document.getElementById("submit")
        var para=document.getElementById("para")
        var para1=document.getElementById("para1")
        var para2=document.getElementById("para2")
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        sub.addEventListener("click",function(event) {
            event.preventDefault()
            var isValid = true
            
        if (names.value.trim() === "") {
            para.textContent = "* Please enter your name"
            names.style.borderColor="red"
            isValid = false
        } else{
            para.textContent = ""
            names.style.borderColor="green"
        }

        if (email.value.trim() === "") {
            para1.textContent = "* Please enter your email"
            email.style.borderColor="red"
            isValid = false
        } else if (!emailPattern.test(email.value)) {
            para1.textContent = "* Please enter a valid email"
            email.style.borderColor="red"
            isValid = false
        } else{
            para1.textContent = ""
            email.style.borderColor="green"
        }

        if (pass.value === "") {
            para2.textContent = "* Please enter your password"
            pass.style.borderColor="red"
            isValid = false
            
        } else if (pass.value.length < 6) {
            para2.textContent = "* Password must be at least 6 characters"
            pass.style.borderColor="red"
            isValid = false
        } else{
            para2.textContent = ""
            pass.style.borderColor="green"
        }

        if (isValid) {
           alert("Successfully Registered!")
           document.getElementById("form").reset()
           names.style.border = ""
           email.style.border = ""
           pass.style.border = ""
        }
        })

        names.addEventListener("input", function () {
        if (names.value.trim() !== "") {
          para.textContent = "";
          names.style.border = "2px solid green";
        }
        })

        email.addEventListener("input", function () {

        if (email.value.trim() === "") {
            para1.textContent = "* Please enter your email";
            email.style.border = "2px solid red";
        } else if (!emailPattern.test(email.value)) {
            para1.textContent = "* Please enter a valid email";
            email.style.border = "2px solid red";
        } else {
            para1.textContent = "";
            email.style.border = "2px solid green";
        }
        })

    pass.addEventListener("input", function () {
       if (pass.value.trim() === "") {
           para2.textContent = "* Please enter your password";
           pass.style.border = "2px solid red";
       } else if (pass.value.length < 6) {
           para2.textContent = "* Password must be at least 6 characters";
           pass.style.border = "2px solid red";
       } else {
           para2.textContent = "";
           pass.style.border = "2px solid green";
      }
    })
    