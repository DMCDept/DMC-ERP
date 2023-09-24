$("#buttonSIGNUP").click(
    function () {
        GetWebService();
        Validate();
        //GetCredential();
    }
);

$("#buttonLogIn").click(
    function () {
        Login();
    }
);

function Validate() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Username = jQuery('#inputUsername').val();
    if (Username.trim() === "") {
        AlertDissmissalText("Please enter Username.", "Warning", "#inputUsername", "before");
        jQuery('#inputUsername').focus();
        return;
    }

    var Email = jQuery('#inputEmail').val();
    if (Email.trim() === "") {
        AlertDissmissalText("Please enter Email.", "Warning", "#inputEmail", "before");
        jQuery('#inputEmail').focus();
        return;
    }

    var Password = jQuery('#inputPassword').val();
    if (Password.trim() === "") {
        AlertDissmissalText("Please enter Password.", "Warning", "#inputPassword", "before");
        jQuery('#inputPassword').focus();
        return;
    }

    var PasswordConfirm = jQuery('#inputPasswordConfirm').val();
    if (PasswordConfirm.trim() !== Password) {
        AlertDissmissalText("Password is not matched.", "Warning", "#inputPassword", "before");
        jQuery('#inputPassword').val('');
        jQuery('#inputPasswordConfirm').val('');
        jQuery('#inputPassword').focus();
        return;
    }

    var data = "{User: '" + Username + "'," +
        "Email: '" + Email + "'," +
        "Pass: '" + Password + "'}";

    var url = "/iServices/Security/Credential.asmx/GetCredentialsJson";
    ShowProgressSmall("#divRegisterForm");
    $.ajax(
        {
            type: "POST",
            url: url,
            data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                Register();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegisterForm", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}


function Register() {

    
    var cred = JSON.parse(jQuery('#inputhiddenCredential').val());
    var url = JSON.parse(jQuery('#inputhiddenWebService').val());


    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    arr.push(cred.e);
    arr.push(cred.p);

    var data = {Data:arr};

    var datastr = JSON.stringify(data);

    

    var srv = "/iServices/Security/SignUp.asmx/Sign";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                AlertDissmissal(response.d, "#divRegisterForm", "after");
                Clear();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(response.responseJSON.Message, "Danger", "#divRegisterForm", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Clear()
{
    jQuery('#inputUsername').val('');
    jQuery('#inputEmail').val('');
    jQuery('#inputPassword').val('');
    jQuery('#inputPasswordConfirm').val('');
}

function Login() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Urname = "";
    Urname = jQuery('#inputUsername').val(); //
    if (Urname.trim() === "") {
        AlertDissmissalText("Please enter Username.", "Warning", "#inputUsernameGroup", "before");
        jQuery('#inputUsername').focus();
        return;
    }

    var Passwrd = "";
    Passwrd = jQuery('#inputPassword').val(); // || 
    if (Passwrd.trim() === "") {
        AlertDissmissalText("Please enter Password.", "Warning", "#inputPasswordGroup", "before");
        jQuery('#inputPassword').focus();
        return;
    }

    var RembrMe = 'true';// jQuery('#inputRememberMe').is(":checked");


    var cred = JSON.parse(jQuery('#inputhiddenCredential').val());
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);


    var data = { Credential: arr, UserName: Urname, Password: Passwrd, RememberMe: RembrMe};
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Security/Authorizations.asmx/AuthenticateUser";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                AlertDissmissal(response.d, "#divLogInform", "after");
                Clear();
                Redirect(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(response.responseJSON.Message, "Danger", "#divLogInform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}


function Redirect(result)
{
    var res = JSON.parse(result);
    //window.location.replace("http://stackoverflow.com");
    var url = window.location.origin;
    url += "/Admin";
    var action = res.iClass;
    if (action === "Success")
        window.location.replace(url);
}