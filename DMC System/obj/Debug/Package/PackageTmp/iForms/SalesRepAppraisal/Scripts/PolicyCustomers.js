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
    argument.push('');//CustomerQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [StartDate] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Trg/Policies.asmx/iTrg_Policies_Customers_Sp_Qry";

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

    var PolicyDetailDiv = jQuery('#PolicyDetail').html();
    jQuery('#PolicyDetail').html('<!--PolicyDetailDiv-->');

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



        var rowPolicyDetails = '';
        var rowPolicyDetailData = '';

        var today = new Date();

        var dd = today.getDate();
        var mm = today.getMonth() + 1;

        var yyyy = today.getFullYear();
        
        if (mm < 10) {
            mm = '0' + mm;
        } 

        var CurrentDate = yyyy + '-' + mm;         


        for (pd = 0; pd < rows.iDataDetails.length; ++pd) {

            var detailrow = rows.iDataDetails[pd];
            var DetailPolicyQID = detailrow["PolicyQID"];


            if (iQID !== DetailPolicyQID)
                continue;

           rowPolicyDetails += '<li class=" nav-item">';
            rowPolicyDetails += '<a ';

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
            var DetailiLangPeriodQID_Name = detailrow["iLangPeriodQID_Name"];


           
            var activateTab = '';
                       
            rowPolicyDetailData += PolicyDetailDiv.replace('<!--PolicyDetailiUID1-->', DetailiUID);//id
            rowPolicyDetailData = rowPolicyDetailData.replace('<!--PolicyDetailName-->', DetailiLangPeriodQID_Name);          

            
            if (DetailStartDate.includes(CurrentDate) && DetailEndDate.includes(CurrentDate)) {

                rowPolicyDetails += 'href="#' + DetailiUID + '" class="nav-link active" data-toggle="tab" aria-expanded="false">';

                activateTab = 'tab-pane active';

                rowPolicyDetailData = rowPolicyDetailData.replace('<!--tabClass-->', activateTab);
            }

            else {
                rowPolicyDetails += 'href="#' + DetailiUID + '" class="nav-link" data-toggle="tab" aria-expanded="false">';

                activateTab = 'tab-pane';

                rowPolicyDetailData = rowPolicyDetailData.replace('<!--tabClass-->', activateTab);
            }
            rowPolicyDetails += DetailiLangPeriodQID_Name + '</a> </li>';

            rowPolicyDetailData = rowPolicyDetailData.replace('<!--dPlanned-->', DetailPlanned);
            rowPolicyDetailData = rowPolicyDetailData.replace('<!--dActual-->', DetailActual);
            rowPolicyDetailData = rowPolicyDetailData.replace('<!--dAchievement-->', DetailAchievement);
            rowPolicyDetailData = rowPolicyDetailData.replace('<!--dPlannedTimePct-->', DetailPlannedTimePct);//<!--tabCLAss-->
            rowPolicyDetailData = rowPolicyDetailData.replace('<!--dActualTimePct-->', DetailActualTimePct);



            var rowCustomerData = '';
            var rownumber = 1;
            for (cd = 0; cd < rows.iDataCustomers.length; ++cd) {

                var cutomerpolicyrow = rows.iDataCustomers[cd];
                var CustomerPeriodQID = cutomerpolicyrow["PeriodQID"];

                if (DetailPeriodQID !== CustomerPeriodQID)
                    continue;

                rowCustomerData += '<tr>';
                rowCustomerData += '<td class="text-nowrap" scope="row">' + rownumber + '</td>';


                var CustomerQID = cutomerpolicyrow["CustomerQID"];
                var ciUID = cutomerpolicyrow["iUID"];
                var cPlanned = cutomerpolicyrow["Planned"];
                var cActual = cutomerpolicyrow["Actual"];
                var cAchievement = cutomerpolicyrow["Achievement"];
                var cDetailTimePct = cutomerpolicyrow["TimePct"];
                var cPlannedTimePct = cutomerpolicyrow["PlannedTimePct"];
                var cActualTimePct = cutomerpolicyrow["ActualTimePct"];
                //var cPeriodQID_Name = detailrow["PeriodQID_Name"];
                var ciLangPeriodQID_Name = cutomerpolicyrow["iLangPeriodQID_Name"];
                var CustomerQID_Name = cutomerpolicyrow["CustomerQID_Name"];
                var iLangCustomerQID_Name = cutomerpolicyrow["iLangCustomerQID_Name"];
                var ciAccountQID_Name = cutomerpolicyrow["iAccountQID_Name"];

                rowCustomerData += '<td>' + iLangCustomerQID_Name + '</td>';
                rowCustomerData += '<td>' + cPlanned + '</td>';
                rowCustomerData += '<td>' + cActual + '</td>';
                rowCustomerData += '<td>' + cAchievement + '</td>';
                rowCustomerData += '<td>' + cDetailTimePct + '</td>';
                rowCustomerData += '<td>' + cActualTimePct + '</td>';

                rownumber++;
                rowCustomerData += '</tr>';

            }

            rowPolicyDetailData = rowPolicyDetailData.replace('<!--PolicyCustomerRows-->', rowCustomerData);
        }

        PolicyData = PolicyData.replace('<!--PolicyDetailDiv-->', rowPolicyDetailData);
        PolicyData = PolicyData.replace('<!--tabMenuPolicyDetail-->', rowPolicyDetails);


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

