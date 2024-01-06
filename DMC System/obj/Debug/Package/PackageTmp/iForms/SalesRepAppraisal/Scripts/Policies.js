jQuery(window).ready(
    function () {
        InitPolicies();
    }
);

function Policies_Qry() {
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
    argument.push('');//PeriodQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [StartDate] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument};
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Trg/Policies.asmx/iTrg_Policies_Details_Sp_Qry";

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
                ShowPolicies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowPolicies(result) {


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

    for (i = 0; i < rows.iData.length; ++i)
    {

        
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
        
        var PolicyData = Policy.replace('<!--PolicyName-->', iLangName);
        PolicyData = PolicyData.replace('<!--PolicyDescription-->', iLangDescription);

        PolicyData = PolicyData.replace('<!--iUID-->', iUID);

        PolicyData = PolicyData.replace('<!--Planned-->', Planned);
        PolicyData = PolicyData.replace('<!--Actual-->', Actual);
        PolicyData = PolicyData.replace('<!--MotivatePct-->', MotivatePct);
        PolicyData = PolicyData.replace('<!--Achievement-->', Achievement);
        PolicyData = PolicyData.replace('<!--TimePct-->', TimePct);
        PolicyData = PolicyData.replace('<!--PlannedTimePct-->', PlannedTimePct);
        PolicyData = PolicyData.replace('<!--ActualTimePct-->', PlannedTimePct);


        var rownumber = 1;

        
        var rowdetails = '';

        for (d = 0; d < rows.iDataDetails.length; ++d) {

            

            var detailrow = rows.iDataDetails[d];
            var DetailPolicyQID = detailrow["PolicyQID"];

            if (iQID !== DetailPolicyQID)
                continue;


            rowdetails += '<tr>';
            rowdetails += '<th class="text-nowrap" scope="row">' + rownumber + '</th>';

            var DetailPeriodQID = detailrow["PeriodQID"];
            var DetailiUID = detailrow["iUID"];
            var DetailStartDate = detailrow["StartDate"];
            var DetailEndDate = detailrow["EndDate"];
            var DetailIsActivated = detailrow["IsActivated"];
            var DetailCurrencyQID = detailrow["CurrencyQID"];
            var DetailPlanned = detailrow["Planned"];
            var DetailActual = detailrow["Actual"];
            var DetailMotivatePct = detailrow["MotivatePct"];
            var DetailAchievement = detailrow["Achievement"];
            var DetailTimePct = detailrow["TimePct"];
            var DetailPlannedTimePct = detailrow["PlannedTimePct"];
            var DetailActualTimePct = detailrow["ActualTimePct"];
            var DetailiLangName = detailrow["iLangName"];
            var DetailiLangDescription = detailrow["iLangDescription"];
            var DetailPeriodQID_Name = detailrow["PeriodQID_Name"];
            var DetailiLangPeriodQID_Name = detailrow["iLangPeriodQID_Name"];
            var DetailiAccountQID_Name = detailrow["iAccountQID_Name"];

            rowdetails += '<td>' + DetailiLangPeriodQID_Name + '</td>';
            rowdetails += '<td>' + DetailPlanned + '</td>';
            rowdetails += '<td>' + DetailActual + '</td>';
            rowdetails += '<td>' + DetailAchievement + '</td>';
            rowdetails += '<td>' + DetailPlannedTimePct + '</td>';
            rowdetails += '<td>' + DetailActualTimePct + '</td>';

            rownumber++;
            rowdetails += '</tr>';
        }

        PolicyData = PolicyData.replace('<!--tbodyPolicy-->', rowdetails);
        v = v + PolicyData;
        
    }

    jQuery('#divPolicies').html(v);
}

function InitPolicies() {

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
                Policies_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

