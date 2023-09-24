jQuery(window).ready(
    function () {
        InitPeriods();
    }
);

function Periods_Qry(PeriodQID, iAccountQID) {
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
    argument.push('');//Top
    argument.push('[iLevel] = 1');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [StartDate] ASC');//Order
    
    argument.push('C56CBFB8-80EA-470F-8F52-A5FBFE296DB6');//iAccountQID

    var data = { Credential: arr, Data: argument};
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Trg/BoardPolicies.asmx/iSet_Periods_Sp_Qry";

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
                ShowPeriods(response.d);
                ShowAccounts(response.d);
                ShowPolicyTotals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function AccountVal(Argu) {  

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var cred;
    var Argus = Argu.split(',', 2);
    let PeriodQID = Argus[0];
    let iAccountQID = Argus[1];
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    PeriodQID = $("#inputPeriodQID").val();
    argument.push(PeriodQID);//PeriodQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order    
    argument.push(iAccountQID);//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Trg/BoardPolicies.asmx/iTrg_Policies_Sp_Qry";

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
                ShowPolicyTotals(response.d);
                ShowPolicies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function PeriodVal(Argu) {

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    
    var cred;
    var Argus = Argu.split(',' , 2);
    let PeriodQID = Argus[0];
    let iAccountQID = Argus[1];
    cred = jQuery('#inputhiddenCredential').val();
    
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push(PeriodQID);//PeriodQID
    $("#inputPeriodQID").val(PeriodQID);
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push(iAccountQID);//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Trg/BoardPolicies.asmx/iTrg_Policies_Sp_Qry";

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
                ShowPolicyTotals(response.d);
                ShowPolicies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
   
}

function ShowPeriods(result) {

    $('inputhiddenPeriods').val(result);

   var rows = JSON.parse(result);
    

    var msg = rows.iMessage;
    var cls = rows.iClass;
    var period = jQuery('#PeriodsDiv').html();
    jQuery('#PeriodBtn').html('');

    

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let v = '';
   
    var m = new Date();
    var CurrentYear = m.getUTCFullYear();   

    for (i = 0; i < rows.iData.length; ++i)
    {        
        
        var row = rows.iData[i];
        var iQID = row["iQID"];        
        var iUID = row["iUID"];
        var StartDate = row["StartDate"];
        var EndDate = row["EndDate"];
        var PeriodQID = row["PeriodQID"];
        var iLevel = row["iLevel"];
        var iSub = row["iSub"];
        var iPath = row["iPath"];
        var iAccountQID = row["iAccountQID"];
        var iLangiUID = row["iLangiUID"];
        var iLangName = row["iLangName"];
        var iLangDescription = row["iLangDescription"];
        var iLangiPath = row["iLangiPath"];
        var iAccountQID_Name = row["iAccountQID_Name"];
        var iLangiAccountQID_Name = row["iLangiAccountQID_Name"];

        var PeriodData = period.replace('<!--iLangName1-->', iLangName);       //NameDisplayed
        PeriodData = PeriodData.replace('<!--PeriodiAccountQID-->', iQID + ',' + "undefined"); 
        
        v = v + PeriodData;
    }

    jQuery('#PeriodsDiv').html(v);
}

function ShowAccounts(result) {

    $('inputhiddenPeriods').val(result);

    var rows = JSON.parse(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    var account = jQuery('#AccountDiv').html();
    jQuery('#AccountLbl').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

        for (iacc = 0; iacc < rows.iDataAccounts.length; ++iacc) {
            let aa = '';
            var accountsrow = rows.iDataAccounts[iacc];
            var iQIDacc = accountsrow["iQID"];
            var iUIDacc = accountsrow["iUID"];
            var Nameacc = accountsrow["Name"];
            var FullNameacc = accountsrow["FullName"];
            var iQNameacc = accountsrow["iQName"];
            var Informationacc = accountsrow["Information"];

            var periodsrow = rows.iData[iacc];
            var PeriodQID = periodsrow["iQID"];
            var PeriodiAccountQID = periodsrow["iAccountQID"];

            var accountData = '';

            accountData = account.replace('inputAllBtn', iUIDacc);         
            //$("#inputPeriodQID").val(PeriodQID);
            accountData = accountData.replace('AllLbl,undefined', PeriodQID + ',' + iQIDacc);
            
            accountData = accountData.replace('>All<', '>' + Nameacc + '<');

            //accountData = accountData.replace('<!--AllPeriodiQIDacc-->', PeriodQID + ',' + "undefined");
            
            aa = aa + accountData;

            jQuery('#AccountDiv').append(aa);
    }

    
   
}

function ShowPolicyTotals(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;   


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iDataPoliciesTotal[0];
    let iQIDTotal = row["iQID"];
    let PeriodQIDTotal = row["PeriodQID"];
    let iUIDTotal = row["iUID"];
    let StartDateTotal = row["StartDate"];
    let EndDateTotal = row["EndDate"];
    let IsActivatedTotal = row["IsActivated"];
    let CurrencyQIDTotal = row["CurrencyQID"];
    let PlannedTotal = row["Planned"];
    let ActualTotal = row["Actual"];
    let AchievementTotal = row["Achievement"];
    let TimePctTotal = row["TimePct"];
    let ActualTimePctTotal = row["ActualTimePct"];
    let PlannedTimePctTotal = row["PlannedTimePct"];
    let iLangNameTotal = row["iLangName"];
    let iLangDescriptionTotal = row["iLangDescription"];
    let PeriodQID_NameTotal = row["PeriodQID_Name"];
    let iLangPeriodQID_NameTotal = row["iLangPeriodQID_Name"];
    let iAccountQID_NameTotal = row["iAccountQID_Name"];

        //--------------Totals
    $('#aPlanned').text(PlannedTotal);
    $('#aActual').text(ActualTotal);
    $('#aAchievement').text(AchievementTotal);
    $('#aTimePct').text(TimePctTotal);
    $('#aPlannedTimePct').text(PlannedTimePctTotal);
    $('#aActualTimePct').text(ActualTimePctTotal);
    $('#PeriodName').text(iLangPeriodQID_NameTotal);    
}

function ShowPolicies(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    var Policies = jQuery('#tableDiv').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let pd = '';

    var rownumber = 1;


    var PolicyDatarow = '';
    var PoliciesData = '';
    $('#tbodyPolicy').html('');
    for (iPs = 0; iPs < rows.iData.length; ++iPs) {

        PolicyDatarow = '<tr>';
        PolicyDatarow += '<td>' + rownumber + '</td>';

        var rowPolicy = rows.iData[iPs];
        var PolicyiQID = rowPolicy["iQID"];
        var PolicyPeriodQID = rowPolicy["PeriodQID"];
        var PolicyiUID = rowPolicy["iUID"];
        var PolicyStartDate = rowPolicy["StartDate"];
        var PolicyEndDate = rowPolicy["EndDate"];
        var PolicyIsActivated = rowPolicy["IsActivated"];
        var PolicyCurrencyQID = rowPolicy["CurrencyQID"];
        var Planned = rowPolicy["Planned"];
        var Actual = rowPolicy["Actual"];
        var MotivatePct = rowPolicy["MotivatePct"];
        var Achievement = rowPolicy["Achievement"];
        var TimePct = rowPolicy["TimePct"];
        var ActualTimePct = rowPolicy["ActualTimePct"];
        var PlannedTimePct = rowPolicy["PlannedTimePct"];
        var PolicyiLangName = rowPolicy["iLangName"];
        var PolicyiLangDescription = rowPolicy["iLangDescription"];
        var PolicyPeriodQID_Name = rowPolicy["PeriodQID_Name"];
        var PolicyiLangPeriodQID_Name = rowPolicy["iLangPeriodQID_Name"];
        var PolicyiAccountQID_Name = rowPolicy["iAccountQID_Name"];


        PolicyDatarow += '<td>' + PolicyiLangName + '</td>';
        PolicyDatarow += '<td>' + parseFloat(Planned).toFixed(3) + '</td>';
        PolicyDatarow += '<td>' + parseFloat(Actual).toFixed(3) + '</td>';
        PolicyDatarow += '<td>' + parseFloat(Achievement).toFixed(3) + '</td>';
        PolicyDatarow += '<td>' + parseFloat(TimePct).toFixed(3) + '</td>';
        PolicyDatarow += '<td>' + parseFloat(PlannedTimePct).toFixed(3) + '</td>';
        PolicyDatarow += '<td>' + parseFloat(ActualTimePct).toFixed(3) + '</td>';
        PolicyDatarow += '<td> <a href="/SalesRepAppraisal/Policies" class="btn btn-warning btn-circle"><i class="fa fa-check"></i> </button></td>';

        rownumber++;
        PolicyDatarow += '</tr>';
        $('#tbodyPolicy').append(PolicyDatarow);
    }
}

function InitPeriods() {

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
                Periods_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

