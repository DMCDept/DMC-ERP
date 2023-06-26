jQuery(window).ready(
    function () {
        InitLocalization();
    }
);

function TableLocalizations_Query() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ObjectName
    argument.push('');//Key1St
    argument.push('');//Key2Nd
    argument.push('');//Key3Rd
    argument.push('');//Key4Th
    argument.push('');//KeyOther
    argument.push('');//ColumnName
    argument.push('');//Top
    argument.push('');//Columns
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/iSys_TableLocalizations_Sp_Query";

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
                ShowLocalizations(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowLocalizations(result) {


    var rows = JSON.parse(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    var Policy = jQuery('#divPoliciesPanel').html();
    jQuery('#divPolicies').html('');




    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let v = '';

    for (i = 0; i < rows.iData.length; ++i) {


        var row = rows.iData[i];
        var iQID = row["iQID"];
        var PeriodQID = row["PeriodQID"];
        var iUID = row["iUID"];
        var StartDate = row["StartDate"];
        var EndDate = row["EndDate"];
        var IsActivated = row["IsActivated"];
        var CurrencyQID = row["CurrencyQID"];
        var Planned = row["Planned"];
        var Actual = row["Actual"];
        var MotivatePct = row["MotivatePct"];
        var Achievement = row["Achievement"];
        var TimePct = row["TimePct"];
        var ActualTimePct = row["ActualTimePct"];
        var PlannedTimePct = row["PlannedTimePct"];
        var iLangName = row["iLangName"];
        var iLangDescription = row["iLangDescription"];
        var PeriodQID_Name = row["PeriodQID_Name"];
        var iLangPeriodQID_Name = row["iLangPeriodQID_Name"];
        var iAccountQID_Name = row["iAccountQID_Name"];



        v = v + PolicyData;

    }

    jQuery('#divPolicies').html(v);
}

function InitLocalization() {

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
                TableLocalizations_Query();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

