jQuery(window).ready(
    function () {
        initMainStyle();
        CheckEmployee();
    }
);

function initMainStyle() {
    $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
    $(".left-sidebar").attr("data-sidebarbg", "skin6");
    $(".logo-text").text("Employee");
    $(".dt-button").addClass("btn btn-info");
}

function CheckEmployee() {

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
                GetCurrentEmployee();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function GetCurrentEmployee() {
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
    argument.push(''); //iQID
    argument.push(''); //ContactQID
    argument.push(''); //JobQID
    argument.push(''); //LocationQID
    argument.push(''); //DepartmentQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push(''); //DivisionQID
    argument.push(''); //SectorQID
    argument.push(''); //SectionQID
    argument.push(''); //GroupQID
    argument.push(''); //iAccountQID
    argument.push(''); //iUser
    argument.push(''); //iMessage
    argument.push(''); //iMessageText
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_CurrenEmployee_Sp_Qry";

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
                GetEmployee(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });
}

function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let employee = $('#inputhiddenEmployee').val();

        $('#inputhiddenEmployee').val(iQID);
        Activities_Qry();
        Shift_Qry();
        Causes_Qry();
        Requests_Qry();
    }
}

//Activity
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
    argument.push('');//iQID   
    argument.push('');//TypeQID
    argument.push('');//ElementQID
    argument.push('');//ShiftQID
    argument.push('');//Top
    //argument.push(' [Balance] = 1');//Where
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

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
                ShowActivities(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function ShowActivities(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#ActivityQID", "after");
        return;
    }

    let Activityoption = '<optgroup id="optgroupActivityOptions" label="Activity List">\n';

    if (rows.iData.length === 0) {
        Activityoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Datepart = row["Datepart"];
        let ShiftSubstituted = row["ShiftSubstituted"];
        let Name = row["Name"];
        Activityoption += '<option value="' + iQID + ',' + Datepart + ',' + ShiftSubstituted + '">' + Name + '</option>\n';
    }
    Activityoption += '</optgroup>';
    jQuery('#ActivityQID').append(Activityoption);
}

function Activitysplit() {
    let ActivityQID = $('#ActivityQID').val()//ActivityQID 

    let split = ActivityQID.split(',');
    let Activity = split[0];
    let Datepart = split[1];
    let ShiftSubstituted = split[2];

    if (ShiftSubstituted == 'true') {
        jQuery('#ShiftQID').prop("disabled", false);
    }
    else if (ShiftSubstituted == 'False') {
        jQuery('#ShiftQID').prop("disabled", true);
    }

    if (Datepart == 'year' || Datepart == 'Quarter' || Datepart == 'month' || Datepart == 'day' || Datepart == 'week' || Datepart == 'weekday') {
        jQuery('#hours').prop("disabled", true);
        jQuery('#minuts').prop("disabled", true);
    }
    else {
        jQuery('#hours').prop("disabled", false);
        jQuery('#minuts').prop("disabled", false);
    }
}
//shift Qry
function Shift_Qry() {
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
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_Shift_Qry";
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
                ShowShifts(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });


}
function ShowShifts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    let Shiftoption = '<optgroup id="optgroupShiftOptions" label="Shift List">\n';

    if (rows.iData.length === 0) {
        Shiftoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"]
        var Name = row["Name"];
        Shiftoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Shiftoption += '</optgroup>';
    jQuery('#ShiftQID').append(Shiftoption);

}

//Causes Qry
function Causes_Qry() {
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Causes.asmx/HR_Att_Causes_Qry";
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
                ShowCauses(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });


}
function ShowCauses(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    let Causeoption = '<optgroup id="optgroupCauseoption" label="Causes List">\n';

    if (rows.iData.length === 0) {
        Causeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"]
        var Name = row["Name"];
        Causeoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Causeoption += '</optgroup>';
    jQuery('#CauseQID').append(Causeoption);

}
//calculate
//used when click on calc botton
function Request() {

    $('#CurrentRequestQID').val('');
    $('#ShowMyRequestTable').addClass(["d-none"]);

    let EmployeeQID = $('#inputhiddenEmployee').val();
    let ActivityQID = $('#ActivityQID').val()//ActivityQID 

    let split = ActivityQID.split(',');
    let Activity = split[0];

    //var RequestQID;
    var ShiftQID = jQuery('#ShiftQID').val();
    var StatusDate = jQuery('#StatusDate').val();
    var Datesplit = StatusDate.split('/');
    var hours = jQuery('#hours').val();
    var minuts = jQuery('#minuts').val();
    var time = Datesplit[2] + '-' + Datesplit[0] + '-' + Datesplit[1] + ' ' + hours + ':' + minuts;
    var value = jQuery('#value').val();
    var CauseQID = jQuery('#CauseQID').val();
    var CauseNotes = jQuery('#CauseNotes').val();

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

    if (StatusDate === '' || StatusDate === undefined) {
        jQuery('#StatusDate').addClass("is-invalid");
        jQuery('#LblReuired').removeClass("d-none");
        return;
    }
    else {
        jQuery('#StatusDate').removeClass("is-invalid");
    }
    if (value === '' || value === undefined) {
        jQuery('#value').addClass("is-invalid");
        return;
    }
    else {
        jQuery('#value').removeClass("is-invalid");
    }

    argument.push('false');//Admin
    argument.push(EmployeeQID);//EmployeeQID
    argument.push(Activity);//ActivityQID
    argument.push(time);//StartTime
    argument.push(value);//value
    argument.push(ShiftQID);//ShiftQID
    argument.push(CauseQID);//CauseQID
    argument.push(CauseNotes);//CauseNotes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Details.asmx/HR_Att_Emp_Act_Det_Request";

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
                requestdone(response.d);
                $('#ShowMyRequestTable').removeClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

function requestdone(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    var msgtxt = rows.iMessageText;
    var RequestQID = rows.RequestQID;
    var EmployeeQID = rows.EmployeeQID;
    var ActivityQID = rows.ActivityQID;

    $('#CurrentRequestQID').val(RequestQID);

    if (cls == "Success") {
        if (msg != 0) {
            AlertDissmissalText(msgtxt, "Danger", "#requestsuccessmsg", "before");
        }
        else {
            AlertDissmissalText("Request sent successfully!", "Success", "#requestsuccessmsg", "before");
            ShowMyRequest(RequestQID, EmployeeQID, ActivityQID);

        }
        return;
    }

}

function ShowMyRequest(RequestQID, EmployeeQID, ActivityQID) {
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
    argument.push(RequestQID);//iQID
    argument.push(EmployeeQID);//EmployeeQID
    argument.push('');//ManagerQID
    argument.push('');//CauseQID
    argument.push(ActivityQID);//ActivityQID
    argument.push('');//ShiftQID
    argument.push('');//ApproveReasonQID
    argument.push('');//FirstContactQID
    argument.push('');//FirstApproveReasonQID
    argument.push('');//SecondContactQID
    argument.push('');//SecondApproveReasonQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/iHrT_Requests_Sp_Qry";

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
                viewMyRequestGrid(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

function viewMyRequestGrid(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Date = row["Date"];
        let EmployeeQID_Name = row["EmployeeQID_Name"];
        let EmployeeQID = row["EmployeeQID"];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let Value = row["Value"];
        let ActivityQID = row["ActivityQID"];
        let ActivityQID_Name = row["ActivityQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DateField">' + Date + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyViewRequest').append(rowdetails);
}



function CancelRequest() {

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
    let RequestQID = $('#CurrentRequestQID').val();
    argument.push(RequestQID);//RequestQID  

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/iHrT_Requests_Sp_Cancel";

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
                AlertDissmissalText("Your Request is Canceld!", "Warning", "#divRequest", "before");
                $('#ShowMyRequestTable').addClass(["d-none"])
                $('#CurrentRequestQID').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

//View REquests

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

    var argument = [];
    argument.push('');//iQID,
    let EmployeeQID = $('#inputhiddenEmployee').val();
    argument.push(EmployeeQID);//,
    argument.push('');//ManagerQID,
    argument.push('');//CauseQID,
    argument.push('');//ActivityQID,
    argument.push('');//ShiftQID,
    argument.push('');//ApproveReasonQID,
    argument.push('');//FirstContactQID,
    argument.push('');//FirstApproveReasonQID,
    argument.push('');//SecondContactQID,
    argument.push('');//SecondApproveReasonQID,
    let TOP = $('#inputTop').val();
    argument.push('TOP ' + TOP);//Top

    let where = "";
    argument.push(where);//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('Order By [Date] DESC');//Order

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
    console.log(rows.iData);
    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Admin = row["Admin"];
        let Date = row["Date"];
        let Datepart = row["Datepart"];
        let Start = row["Start"];
        let Value = row["Value"];
        let Verified = row["Verified"];
        let Approved = row["Approved"];
        let FirstApproved = row["FirstApproved"];
        let SecondApproved = row["SecondApproved"];
        let ActivityQID_Name = row["ActivityQID_Name"];

        if (isTruth(Admin)) {
            rowdetails += '<tr class="align-content-center"  style="background-color:aquamarine" id="' + iQID + '-tr">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        }
        else {
            rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        }
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + ActivityQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Date + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Datepart + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Start + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Value + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        if (isTruth(Verified) && isTruth(Approved) && isTruth(FirstApproved) && isTruth(SecondApproved))
        {
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Requests_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        }
        else if(
            !isTruth(Verified) && !isTruth(Approved) && !isTruth(FirstApproved) && !isTruth(SecondApproved)
        ) {
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Requests_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        }
        else {
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Requests_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Requests_Cancel(this.name)" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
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
    let EmployeeQID = $('#inputhiddenEmployee').val();
    argument.push(EmployeeQID);//,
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
        if (Approved === 1 || Approved==='True') {
            Approved = "Approved"
        }
        else {
            Approved="Not Approved"
        }
        $('#textareaApproveNotes').val(Approved);
        $('#textareaFirstApproveNotes').val(FirstApproveNotes);
        $('#textareaSecondApproveNotes').val(SecondApproveNotes);
        $('#textareaNotes').val(Notes);
    }

}