jQuery(window).ready(
    function () {
        InitAccount_Aging();
    }
);

//Qry
function Account_Aging_Qry() {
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

    $('#inputhiddenChart').val($('#selectChartQID').val());
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//

    $('#inputhiddenProfile').val($('#selectProfileQID').val());
    let ProfileQID = $('#inputhiddenProfile').val();
    argument.push(ProfileQID);//

    $('#inputhiddenAccount').val($('#selectAccountQID').val());
    let AccountQID = $('#inputhiddenAccount').val();
    argument.push(AccountQID);//


    argument.push('');

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Aging.asmx/iGld_Accounts_Sp_Qry_Aging";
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
                ShowAccount_Aging(response.d);
                //ShowAccount_AgingResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Aging", "before");
            }
        });


}
function clear_Qry() {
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
    $('#inputhiddenChart').val($('#selectChartQID').val());
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (faltyValue(ChartQID))
        return;

    argument.push('');// iQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Agings.asmx/iGld_Account_Agings_Qry";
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
                ShowAccount_Aging(response.d);
                ShowAccount_AgingResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Aging", "before");
            }
        });


}

function ShowAccount_Aging(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyAccount-Aging').html('');
    $('#theadAccount-Aging').html('');
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    let headdetails = '';
    headdetails += '<td class="text-nowrap text-center align-middle" scope="row">#</td>';
    for (var headtitle in rows.iData[0]) {
        if (headtitle === "AccountQID_iUID")
            headtitle = "Account ID";
        else if (headtitle === "AccountQID_Name")
            headtitle = "Account Name";
        else if (headtitle === "AccountQID_Impact")
            headtitle = "Impact";

        headdetails += '<td class="align-middle">' + headtitle + '</td>';
    }
    $('#theadAccount-Aging').append(headdetails);



    let rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        rowdetails += '<tr class="align-content-center">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        for (var cd in row) {
            rowdetails += '<td class="align-middle">' + row[cd] + '</td>';
        }
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyAccount-Aging').append(rowdetails);

}
function ShowAccount_AgingResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}


function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputProfile').val('');
    jQuery('#inputImpact').val('');
    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

//init
function InitAccount_Aging() {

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
                selectChartCommands();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewAccount_Agings() {
    $('#FormLbl').text('Insert & Update');
    jQuery('#inputhiddenChart').val($('#selectChartQID').val());
    selectAccountCommands();
    cleardata();
}


function selectChartCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadChartQID").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Charts.asmx/iGld_Charts_Sp_Qry";
    //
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
                initChartCommands(response.d);
                $("#loadChartQID").addClass(["d-none"]);
                Account_Aging_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectChartQID", "after");
            }
        });


}

function initChartCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#selectChartQID').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectChartQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#selectChartQID').append('<option value="">No Data To Provide</option>');
        return;
    }


    let ChartQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ChartQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#selectChartQID').append(ChartQIDoption);
    $("#selectChartQID").val($("#selectChartQID option:first").val());
    $("#inputhiddenChart").val($("#selectChartQID option:first").val());



}
function selectAccountCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ProfileQID = $('#selectProfileQID').val();

    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//ClosingAccountQID
    argument.push('');//Top

    let Where = 'iSub = 0 AND [iQID] IN (SELECT [AccountQID] FROM [iGld].[Age_Profile_Accounts] WHERE [ChartQID] = \''
        + ChartQID + '\' AND [ProfileQID] = \'' + ProfileQID + '\')';

    argument.push(Where);//Where
    argument.push('');//Keyword
    argument.push('Order by iuid');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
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
                initAccountCommands(response.d);
                $("#loadAccountQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountQID", "after");
            }
        });


}

function initAccountCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        AccountQIDoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    jQuery('#optgroupAccountQIDoption').append(AccountQIDoption);
    $("#selectAccountQID").select2();
}

function selectProfileCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadProfileQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadProfileQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//IQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profiles.asmx/iGld_Age_Profiles_Qry";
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
                initProfileCommands(response.d);
                $("#loadProfileQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectProfileQID", "after");
            }
        });


}

function initProfileCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupProfileQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectProfileQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupProfileQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupProfileQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ProfileQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        ProfileQIDoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    jQuery('#optgroupProfileQIDoption').append(ProfileQIDoption);
    $("#selectProfileQID").select2();
}





