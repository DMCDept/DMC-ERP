jQuery(window).ready(
    function () {
        Init();
    }
);



function Init() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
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
                jQuery('#inputhiddenCredential').val(response.d);
                Read();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Read() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Accounts/Account.asmx/GetSelected";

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
                ShowOpen(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(response.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowOpen(result) {

    var rows = jQuery.parseJSON(result);

    let msg = rows.iMessage;
    let cls = rows.iClass;

    let iData = rows.iData[0];

    let accname = jQuery('#spanAccountName').html();
    accname = accname.replace("<!--AccountName-->", iData.iLangName);



    jQuery('#spanAccountName').html(accname);
    jQuery('#h5FullName').text(iData.iLangFullName);
    jQuery('#imgLogoUrl').attr("src", `/iResources/iAccounts/${iData.iUID}/logo.png`);

    let lightLogoTxt = document.querySelectorAll("[id='lightLogoTxt']");
    lightLogoTxt.forEach((item) => item.src = `/iResources/iAccounts/${iData.iUID}/logo-light-text.png`);

    let logoIcon = document.querySelectorAll("[id='logoIcon']");
    logoIcon.forEach((item) => item.src = `/iResources/iAccounts/${iData.iUID}/logo-icon.png`);

    let lightLogoIcon = document.querySelectorAll("[id='lightLogoIcon']");
    lightLogoIcon.forEach((item) => item.src = `/iResources/iAccounts/${iData.iUID}/logo-light-icon.png`);

}