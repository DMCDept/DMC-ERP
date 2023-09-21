jQuery(window).ready(
    function () {
        InitRequests();
    }
);

//QRY
function Requests_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let Verified = 0;
    if ($('#checkboxVerified').is(':checked')) {
        Verified = 1;
    }
    
    let Approved = 0;
    if ($('#checkboxApproved').is(':checked')) {
        Approved = 1;
    }

    let FirstApproved = 0;
    if ($('#checkboxFirstApprroved').is(':checked')) {
        FirstApproved = 1;
    }

    let SecondApproved = 0;
    if ($('#checkboxSecondApprroved').is(':checked')) {
        SecondApproved = 1;
    }

    var argument = [];
    argument.push('');//iQID,
    argument.push('');//EmployeeQID,
    argument.push('');//ManagerQID,
    argument.push('');//CauseQID,
    /// put her iqid from activity
    let ActivityQID = jQuery('#FilterByActivity').val();

    if (ActivityQID === '' && ActivityQID === 'undefined' && ActivityQID === null && ActivityQID === 'Activities List') 
        argument.push('');
    else
    argument.push(ActivityQID);//ActivityQID,

    argument.push('');//ShiftQID,
    argument.push('');//ApproveReasonQID,
    argument.push('');//FirstContactQID,
    argument.push('');//FirstApproveReasonQID,
    argument.push('');//SecondContactQID,
    argument.push('');//SecondApproveReasonQID,
    let TOP = $('#inputTop').val();
    argument.push('TOP ' + TOP);//Top

    let currentDatefrom = $('#inputDatefromfilter').val();//Where
    //let d = DatefromSplit.split("/");
    //let currentDatefrom = d[2] + '-' + d[0] + '-' + d[1];

    let currentDateTo = $('#inputDateTofilter').val();//Where
    //let c = DatetoSplit.split("/");
    //let currentDateTo = c[2] + '-' + c[0] + '-' + c[1];

    let  where = "[Verified] = \'" + Verified + "\' AND [Approved] = \'" + Approved + "\' AND [FirstApproved] = \'" + FirstApproved + "\' AND [SecondApproved] = \'" + SecondApproved + "\'";

    if (currentDatefrom !== null && currentDatefrom !== 'undefined' && currentDatefrom !== '' && currentDatefrom !== "undefined--undefined") {
        if (where !== '')
            where += ' AND CAST([Start] as date) >= \'' + currentDatefrom + '\'';
        else
            where = 'CAST([Start] as date) >= \'' + currentDatefrom + '\'';
    }

    if (currentDateTo !== null && currentDateTo !== 'undefined' && currentDateTo !== '' && currentDateTo !== "undefined--undefined") {
        if (where !== '')
            where += ' AND CAST([Start] as date) <= \'' + currentDateTo + '\'';
        else
            where = 'CAST([Start] as date) <= \'' + currentDateTo + '\'';
    }

    if (where !== '')
        argument.push(where);
    else
        argument.push("[Verified] = \'" + Verified + "\' AND [Approved] = \'" + Approved + "\' AND [FirstApproved] = \'" + FirstApproved + "\' AND [SecondApproved] = \'" + SecondApproved + "\'");//Where


    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('Order By [Start] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Requests.asmx/HR_Att_Request_Qry";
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
                ShowRequests(response.d);
                ShowRequestsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}
function ShowRequests(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyRequests').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Admin = row["Admin"]; 
        let Date = row["Date"];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let EmployeeQID_Name = row["EmployeeQID_Name"]
        let Datepart = row["Datepart"];
        let Start = row["Start"];
        let Value = row["Value"];
        let Verified = row["Verified"];
        let ActivityQID_Name = row["ActivityQID_Name"];

        if (Admin == 'True') {
            rowdetails += '<tr class="align-content-center"  style="background-color:aquamarine" id="' + iQID + '-tr">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        }
        else {
            rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        }
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + EmployeeQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + EmployeeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-Activity-Name">' + ActivityQID_Name + '</td>';
        //rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Date + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Datepart + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Start + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Value + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        if (Verified === 'True' || Verified === 'true' || Verified === true) {
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Requests_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Requests_Cancel(this.name)" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        }
        else {
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Requests_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
         }
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyRequests').append(rowdetails);

}
function ShowRequestsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//selects
function Activities_Qry() {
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
    argument.push('');//iQID,
    argument.push('');//TypeQID,
    argument.push('');//ElementQID,
    argument.push('');//ShiftQID,
    /// put her iqid from activity
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Qry";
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
                initActivitiesCommands(response.d);
                jQuery('#loadActivityFilter').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}
function initActivitiesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByActivity", "before");
        return;
    }

    let Activitiesoption = '<optgroup id="optgroupActivitiesoptions" label="Activities List">\n';

    if (rows.iData.length === 0) {
        Activitiesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Activitiesoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>\n';
    }
    Activitiesoption += '</optgroup>';
    jQuery('#FilterByActivity').append(Activitiesoption);
}


// CANCELLED
function Requests_Cancel(ReqQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let RQID = ReqQID;
    var argument = [];
    argument.push(RQID);//iQID,
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Requests.asmx/iHrT_Requests_Sp_Cancel";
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
                Requests_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

//view 
function Requests_View(ReqQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let RQID = ReqQID;
    var argument = [];
    argument.push(RQID);//iQID,
    argument.push('');//EmployeeQID,
    argument.push('');//ManagerQID,
    argument.push('');//CauseQID,
    argument.push('');//ActivityQID,
    argument.push('');//ShiftQID,
    argument.push('');//ApproveReasonQID,
    argument.push('');//FirstContactQID,
    argument.push('');//FirstApproveReasonQID,
    argument.push('');//SecondContactQID,
    argument.push('');//SecondApproveReasonQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Requests.asmx/HR_Att_Request_Qry";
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
                viewRequestData(response.d);
                $('#hiddeninputRequestQID').val(ReqQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });
}

function viewRequestData(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Date = row["Date"];
        let Admin = row["Admin"];
        let EmployeeQID = row["EmployeeQID"];
        let ManagerQID = row["ManagerQID"];
        let CauseQID = row["CauseQID"];
        let CauseNotes = row["CauseNotes"];
        let ActivityQID = row["ActivityQID"];
        let Datepart = row["Datepart"];
        let ShiftQID = row["ShiftQID"];
        let Start = row["Start"];
        let Value = row["Value"];
        let End = row["End"];
        let Verified = row["Verified"];
        let VerifyNotes = row["VerifyNotes"];
        let Approved = row["Approved"];
        let ApproveReasonQID = row["ApproveReasonQID"];
        let ApproveNotes = row["ApproveNotes"];
        let Notes = row["Notes"];
        let FirstContactQID = row["FirstContactQID"];
        let FirstApproved = row["FirstApproved"];
        let FirstApproveReasonQID = row["FirstApproveReasonQID"];
        let FirstApproveNotes = row["FirstApproveNotes"];
        let SecondContactQID = row["SecondContactQID"];
        let SecondApproved = row["SecondApproved"];
        let SecondApproveReasonQID = row["SecondApproveReasonQID"];
        let SecondApproveNotes = row["SecondApproveNotes"];
        let iAccountQID = row["iAccountQID"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let ShiftQID_Name = row["ShiftQID_Name"];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let ManagerQID_iUID = row["ManagerQID_iUID"];
        let CauseQID_Name = row["CauseQID_Name"];
        let ApproveReasonQID_Name = row["ApproveReasonQID_Name"];
        let FirstApproveReasonQID_Name = row["FirstApproveReasonQID_Name"];
        let SecondApproveReasonQID_Name = row["SecondApproveReasonQID_Name"];
        let FirstContactQID_Name = row["FirstContactQID_Name"];
        let SecondContactQID_Name = row["SecondContactQID_Name"];
        let ActivityQID_Name = row["ActivityQID_Name"];
        let EmployeeQID_Name = row["EmployeeQID_Name"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];

        $('#hiddeninputRequestQID').val(iQID);

         //basictab   
        $('#inputhiddeniUID').val(iUID);
        $("#inputDate").val(Date);
        $('#textareaCauseNotes').val(CauseNotes);
        $('#inputDatepart').val(Datepart);
        $('#textareaVerifyNotes').val(VerifyNotes);
        $('#textareaApproveNotes').val(ApproveNotes);
        $('#textareaFirstApproveNotes').val(FirstApproveNotes);
        $('#textareaSecondApproveNotes').val(SecondApproveNotes);
        $('#textareaNotes').val(Notes);
    }

}
//init1
function InitRequests() {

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
                Activities_Qry();
                Requests_Qry();
                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}