jQuery(window).ready(
    function () {
        Init();
    }
);

function GetAccounts() {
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
    var srv = "/iServices/Accounts/Account.asmx/GetAccounts";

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
                ShowRow(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(response.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowRow(result) {

    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    var Acc = jQuery('#divAccountData').html();
    jQuery('#divDataForm').html('');




    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    for (i = 0; i < rows.iData.length; ++i) {


        var row = rows.iData[i];

        var iQID = row["iQID"];
        var iUID = row["iLangiUID"];
        var IsApproved = row["IsApproved"];
        var Name = row["iLangName"];
        var Info = row["iLangInformation"];
        var LogoURL = row["iLangLogoURL"];

        var accdata = Acc.replace('<!--LogoURL-->', `/iResources/iAccounts/${iUID}/logo.png`);
        accdata = accdata.replace('<!--iUID-->', iUID);

        if (IsApproved === "True")
            accdata = accdata.replace('<!--IsApproved-->', 'Approved');
        else
            accdata = accdata.replace('<!--IsApproved-->', 'Waiting');

        accdata = accdata.replace('<!--Name-->', Name);
        accdata = accdata.replace('<!--Info-->', Info);
        accdata = accdata.replace('<!--iQID-->', iQID);
        accdata = '<div id="div' + iUID + '" class="col-md-6 col-lg-4">\n' + accdata + '\n</div>\n';

        var AccountData = jQuery('#divDataForm').html();
        if (AccountData !== "" && AccountData !== undefined)
            AccountData = AccountData + accdata;
        else
            AccountData = accdata;
        jQuery('#divDataForm').html(AccountData);
    }

}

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
                GetAccounts();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Open(iQIDIn) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var data = { Credential: arr, iQID: iQIDIn };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Accounts/Account.asmx/Select";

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
                window.location.href = "/Center";
            },
            error: function (response, status, err) {
                AlertDissmissalText(response.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowOpen(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    AlertDissmissalText(msg, cls, "#divPreloader", "after");

}