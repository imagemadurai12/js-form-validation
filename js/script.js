let nameError=document.getElementById('name-error');
let phnError=document.getElementById('phone-error');
let emailError=document.getElementById('email-error');
let msgError=document.getElementById('message-error');
let submitErr=document.getElementById('submit-message');


let uNameVal=()=>
{
    let uName=document.getElementById('userName').value;
    // alert(uName.length);
    if(uName.length==0 || uName.length=='')
    {
        nameError.textContent="Enter the username";
        return false;
    }
    if(!uName.match(/^[a-zA-Z]{3,}[a-zA-Z \.]{2,}$/))
    {
        nameError.textContent="Enter the username properly";
        return false;
    }
    nameError.innerHTML="<i class='fa-regular fa-square-check'></i>";
    return true;
}

let phnVal=()=>
{
    let uNumber=document.getElementById('phnNumber').value;
    // alert(uName.length);
    if(uNumber.length==0 || uNumber.length=='')
    {
        phnError.textContent="Enter the phonenumber";
        return false;
    }
    if(!uNumber.match(/^[0-9]{10}$/))
    {
        phnError.textContent="Enter the phonenumber properly";
        return false;
    }
    phnError.innerHTML="<i class='fa-regular fa-square-check'></i>";
    return true;
}

let emailVal=()=>
{
    let uEmail=document.getElementById('userEmail').value;
    // alert(uName.length);
    if(uEmail.length==0 || uEmail.length=='')
    {
        emailError.textContent="Enter the email";
        return false;
    }
    if(!uEmail.match(/^[a-zA-Z]+([\._]?\w+)*@[a-zA-Z]+([\.]+[a-zA-Z]+)+(\.[a-zA-Z]{2,3})?$/))
    {
        emailError.textContent="Enter the email properly";
        return false;
    }
    emailError.innerHTML="<i class='fa-regular fa-square-check'></i>";
    return true;
}

let msgVal=()=>
{
    let uMsg= document.getElementById('userMsg').value;
    // alert(uName.length);
    if(uMsg.length==0 || uMsg.length=='')
    {
        msgError.textContent="Enter the message";
        return false;
    }
    if(uMsg.length<30)
    {
        msgError.textContent="Must need 30 Characters";
        return false;
    }
    msgError.innerHTML="<i class='fa-regular fa-square-check'></i>";
    return true;
}


let submitVal=()=>
{
   if(!uNameVal() || !phnVal() || !emailVal() || !msgVal())
   {
        submitErr.classList.add('submit-error');
        submitErr.textContent="From have error";

        setTimeout(()=>{
            submitErr.style.opacity="0 !important";
        },2000);
        return false;
    }
    submitErr.classList.remove('submit-error');
    submitErr.classList.add('submit-success');
    submitErr.textContent="Done";
    submitErr.style.opacity=1;

    setTimeout(()=>{
        submitErr.style.opacity="0";
        alert('Form Submitted Successfully');
        window.location.href="./login.html";
    },2000);
    return true;

}