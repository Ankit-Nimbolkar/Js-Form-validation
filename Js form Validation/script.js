


function setError(id,error)
{
    let error1=id.parentElement.querySelector(".error");
    error1.innerText=error;
}

function clearError()
{
    let clear_err = document.getElementsByClassName("error");
    for(let items of clear_err)
    {
        items.innerText="";
    }

    let inputs =document.querySelectorAll("input");
    for (let ip of inputs)
    {
        ip.classList.remove("ie");
        ip.classList.remove("valid");
    }
}

function validateForm()
{
    let retVal=true;
    clearError();
    let name=document.getElementById("fname");
    if(name.value.length <5)
    {   
        name.classList.add("ie");
        setError(name,"Name is to short !");
        retVal=false;
    }
    else{
        name.classList.add("valid");
    }

    let email=document.getElementById("femail");
    if(email.value.length >20)
    {
        email.classList.add("ie");
        setError(email,"email address is to big !");
        retVal=false;
    }
    else{
        email.classList.add("valid");
    }

    let phone=document.getElementById("fphone");
    if(phone.value.length !=10)
    {
        phone.classList.add("ie");
        setError(phone,"phone number must be of 10 digits!");
        retVal=false;
    }
    else{
        phone.classList.add("valid");
    }

    let passPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,}$/;    
    let pass=document.getElementById("fpass");
    if(!passPattern.test(pass.value))
    {
        pass.classList.add("ie");
        setError(pass,"passwords is to small and must be alphanumeric and special character!");
        retVal=false;
    }
    else{
        pass.classList.add("valid");
    }
    let cpass=document.getElementById("fcpass");

    if(cpass.value!=pass.value)
    {
        cpass.classList.add("ie");
        setError(cpass,"confirm password not macthing with original !");
        retVal=false;
    }
    else{
        cpass.classList.add("valid");
    }

return retVal;
}


let form = document.getElementById("myform");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    let isValid = validateForm();

    if(isValid)
    {
        setTimeout(()=>{
            form.submit();
        },1000);
    }
});



let rbtn=document.querySelector("#reset");

rbtn.addEventListener("click",()=>{

    let inputs=document.querySelectorAll("input");

    for(let ip of inputs)
    {
        ip.value="";
    }

    clearError();
});