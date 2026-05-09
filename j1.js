function check()
{

var fn,ln,id,p1,p2,m,emailid,countryvalue,address,english,nonenglish;
fn=document.formreg.fname.value;
ln=document.formreg.lname.value;
id=document.formreg.uid.value;
p1=document.formreg.pass.value;
p2=document.formreg.repass.value;
m=document.formreg.mb.value;
emailid=document.formreg.email.value;
var illegalChars= /[\(\)\<\>\,\;\:\\\/\"\[\]]/;
	var n1=emailid.indexOf("@");
	var n2=emailid.lastIndexOf(".");
countryvalue=document.formreg.country.value;
address=document.formreg.addr.value;
english = document.formreg.en;
nonenglish = document.formreg.nonen; 

if(fn==null || fn=="")
{
alert("please enter the first name");
formreg.fname.focus();
return false;
}
if(ln==null || ln=="")
{
alert("please enter the Last name");
formreg.lname.focus();
return false;
}
if(id==null || id=="")
{
alert("please enter the user id");
formreg.uid.focus();
return false;
}
if(p1==null || p1=="")
{
alert("please enter the password");
formreg.pass.focus();
return false;
}
if(p1.length<6 || p1.length>10)
{
alert("password at least 6 to 10 digit");
formreg.pass.focus();
return false;
} 
if(p2==null || p2=="")
{
alert("please enter the  repassword");
formreg.repass.focus();
return false;
}
if(p2.length<6 || p2.length>10)
{
alert(" re password at least 6 to 10 digit");
formreg.pass.focus();
return false;
}
if(p1!=p2)
{
alert("please enter the password and Repassword same");
formreg.pass.focus();
return false;
}

if(m==null || m=="")
{
alert("please enter the mobile no");
formreg.mb.focus();
return false;
}

if(m.length<10 || m.length>10)
{
alert(" mobile at least 10 digit");
formreg.mb.focus();
return false;
}
if(isNaN(m))
	{
		alert("Invalid mobile number");
		formreg.mb.focus();	
		return false;
	}
if(emailid==null || emailid=="")
{
alert("please enter the email id");
formreg.email.focus();
return false;
}
if(emailid.match(illegalChars))
	{
		alert("Invalid Email address");
		formreg.email.focus();
		return false;
	}
if(n1<1 ||n2-n1<2)
	{
		alert("Invalid Email address");
		formreg.email.focus();
		return false;
	}
	if(countryvalue == "-1" ) 
	{
            alert( "Please provide your country!" );
			formreg.country.focus();
            return false;
    }
	if(address==null || address=="")
{
alert("please enter the address");
formreg.addr.focus();
return false;
}
if ( ( document.formreg.gender[0].checked == false ) && ( document.formreg.gender[1].checked == false ) ) 
  {
  alert ( "Please choose your Gender: Male or Female" ); 
  return false;
  }
if(english.checked==0 &&  nonenglish.checked==0)
{
alert('Select English/Non English');

return false;
}
	
return true;
}
