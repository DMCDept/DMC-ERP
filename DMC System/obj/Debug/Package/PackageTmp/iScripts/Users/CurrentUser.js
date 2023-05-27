
jQuery(window).ready(
    function () {
        CheckUser();
    }
);

function CheckUser() {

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
                GetCurrentUser();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function GetCurrentUser() {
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
    var srv = "/iServices/Users/iUsers.asmx/CurrentContact_ByUserName";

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
                UserData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "before");
            }
        });
}

function UserData(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }

    let UserName = rows.iUserName;
    $('#lbliUserName').text(UserName);
    if (rows.iContact.length < 1) return;

    var row = rows.iContact[0];
    let iQID = row["iQID"];
    let ContactName = row["Name"];

    var Argus = ContactName.split(' ', 2);
    let FirstName = Argus[0];
    let SecondName = Argus[1];

    $('#lbliContactName').text(FirstName + " " + SecondName);
    $('#lblCurrentUser').text(FirstName);
    $('#lblCurrentUser2').text(FirstName + " " + SecondName);
    $('#inputhiddenUser_ContactQID').val(iQID);
}

function GetCurrentYear() {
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
    var srv = "/iServices/Users/iUsers.asmx/CurrentActivityYear";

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
                GetPeriod(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "before");
            }
        });
}

function GetPeriod(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }

    if (rows.iYear.length !== 0) {
        var row = rows.iYear[0];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let lblYearName = $('#lblYearName').length;
        let inputhiddeniYear = $('#inputhiddeniYear').length;
        if (inputhiddeniYear !== 0)
            $('#inputhiddeniYear').val(iQID);
        if (lblYearName !== 0)
            $('#lblYearName').text(Name);

        GetCurrentPeriod(iQID);
    }
}

function GetCurrentPeriod(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(Argu);//YearQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Users/iUsers.asmx/CurrentActivityPeriod";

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
                PeriodData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "before");
            }
        });
}

function PeriodData(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }

    if (rows.iPersonalPeriod.length !== 0) {
        let stringRow = JSON.stringify(rows.iPersonalPeriod[0]);
        let row = JSON.parse(stringRow);

        let PersonalFromDate = row["PersonalFromDate"];
        let PersonalToDate = row["PersonalToDate"];

        let inputhiddeniDefFromDate = $('#inputhiddeniDefFromDate').length;
        let inputhiddeniDefToDate = $('#inputhiddeniDefToDate').length;

        if (inputhiddeniDefFromDate !== 0 && inputhiddeniDefToDate !== 0) {
            $('#inputhiddeniDefFromDate').val(PersonalFromDate);
            $('#inputhiddeniDefToDate').val(PersonalToDate);
        }
    }

    if (rows.iSalaryPeriod.length !== 0) {
        let stringRow = JSON.stringify(rows.iSalaryPeriod[0]);
        let row = JSON.parse(stringRow);

        let YearQID = row["YearQID"];
        let iQID = row["iQID"];
        let SalaryFromDate = row["SalaryFromDate"];
        let SalaryToDate = row["SalaryToDate"];

        let inputhiddeniCurrentYearPeriod = $('#inputhiddeniCurrentYearPeriod').length;
        let inputhiddeniSalDefFromDate = $('#inputhiddeniSalDefFromDate').length;
        let inputhiddeniSalDefToDate = $('#inputhiddeniSalDefToDate').length;

        if (inputhiddeniCurrentYearPeriod !== 0) {
            $('#inputhiddeniCurrentYearPeriod').val(YearQID + '|' + iQID);
        }

        if (inputhiddeniSalDefFromDate !== 0 && inputhiddeniSalDefToDate !== 0) {
            $('#inputhiddeniSalDefFromDate').val(SalaryFromDate);
            $('#inputhiddeniSalDefToDate').val(SalaryToDate);
        }
    }
}