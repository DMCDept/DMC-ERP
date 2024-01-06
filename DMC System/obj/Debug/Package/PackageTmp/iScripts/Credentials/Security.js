$(document).ready(
    function () {
        GetUsername();

    }
);

function GetUsername() {

    var url = "/iServices/Security/Authorizations.asmx/GetUserName";

    $.ajax(
        {
            type: "POST",
            url: url,

            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                    $('#bUsername').text(response.d);
                    $('#h4FullUsername').text(response.d);

                if (response.d === "anonymouse")
                    jQuery('#aLogOut').remove();
            },
            error: function (response) {
                alert("Failed: " + response.d);
            }
        });
}


jQuery('#aLogOut').click(
    function () {


        var url = "/iServices/Security/Authorizations.asmx/LogOut";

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
                    if (response.d === "Successful...")
                        $(location).attr('href', '/');
                    else
                        alert(response.d);
                },
                error: function (response) {
                    alert("Failed: " + response.d);
                }
            });
    }
);


jQuery('#buttonLogIn').click(
    function () {

        var Username = jQuery('#inputUsername').val();
        var Password = jQuery('#inputPassword').val();
        var RememberMe = jQuery('#checkbox-signup').is(":checked");


        var data = "{username: '" + Username + "'," +
            "password: '" + Password + "'," +
            "RememberMe: " + RememberMe + "}";

        var url = "/iServices/Security/Authorizations.asmx/AuthenticateUser";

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
                    if (response.d === "Successful...")
                        $(location).attr('href', '/');
                    else
                        alert(response.d);
                },
                error: function (response) {
                    alert("Failed: " + response.d);
                }
            });
}
);
