jQuery(window).ready(
    function () {
        $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
        $(".left-sidebar").attr("data-sidebarbg", "skin6");
        $(".logo-text").text("Employee");
        $(".dt-button").addClass("btn btn-info");
        CheckEmployee();
       
    }
);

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
                FilterEmployee();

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
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        $('#inputhiddenEmployee').val(iQID);

    }
    Requests_Qry();
    GetReasons();
}


function FilterEmployee() {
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
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Qry";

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
                ShowEmployeesFilter(response.d);
                jQuery('#loadEmployees').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });
}

function ShowEmployeesFilter(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterEmployeeQID", "before");
        return;
    }


    let empfilter = '<optgroup id="optgroupempfilter" label="Employee List">\n';

    if (rows.iData.length === 0) {
        empfilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        empfilter += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    empfilter += '</optgroup>';
    jQuery('#FilterEmployeeQID').append(empfilter);
}

//Reuest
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

    $("#RequestLoad").removeClass("d-none");
    var argument = [];
    argument.push(''); //Step
    argument.push(''); //iQID
    let EmployeeQID = $('#FilterEmployeeQID').val();
    if (!faltyValue(EmployeeQID))
        argument.push(EmployeeQID); //EmployeeQID
    else
        argument.push(''); //EmployeeQID
    let ManagerQID = $('#inputhiddenEmployee').val();
    argument.push(ManagerQID); //ManagerQID
    argument.push(''); //CauseQID
    argument.push(''); //ActivityQID
    argument.push(''); //ShiftQID
    argument.push(''); //ApproveReasonQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrT/Requests_Approve.asmx/iHrT_Requests_Approve_Sp_Qry";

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
                ShowRequestResults(response.d);
                $("#RequestLoad").addClass("d-none");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

function ShowRequestResults(result) {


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
function ShowRequests(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }
    jQuery('#tbodyRequests').html('');

    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        let Step = row["Step"];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Date = row["Date"];
        let Admin = row["Admin"];
        let EmployeeQID = row["EmployeeQID"];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let iLangEmployeeQID_iUID = row["iLangEmployeeQID_iUID"];
        let EmployeeQID_Name = row["EmployeeQID_Name"];
        let ManagerQID = row["ManagerQID"];
        let ManagerQID_iUID = row["ManagerQID_iUID"];
        let ManagerQID_Name = row["ManagerQID_Name"];
        let CauseQID = row["CauseQID"];
        let CauseQID_Name = row["CauseQID_Name"];
        let iLangCauseQID_Name = row["iLangCauseQID_Name"];
        let CauseNotes = row["CauseNotes"];
        let iLangCauseNotes = row["iLangCauseNotes"];
        let ActivityQID = row["ActivityQID"];
        let ActivityQID_Name = row["ActivityQID_Name"];
        let iLangActivityQID_Name = row["iLangActivityQID_Name"];
        let Datepart = row["Datepart"];
        let ShiftQID = row["ShiftQID"];
        let ShiftQID_Name = row["ShiftQID_Name"];
        let iLangShiftQID_Name = row["iLangShiftQID_Name"];
        let Start = row["Start"];
        let Value = row["Value"];
        let End = row["End"];
        let Approved = row["Approved"];
        let ApproveReasonQID = row["ApproveReasonQID"];
        let ApproveReasonQID_Name = row["ApproveReasonQID_Name"];
        let iLangApproveReasonQID_Name = row["iLangApproveReasonQID_Name"];
        let ApproveNotes = row["ApproveNotes"];
        let iLangApproveNotes = row["iLangApproveNotes"];
        let Notes = row["Notes"];
        let iLangNotes = row["iLangNotes"];
        let iAccountQID = row["iAccountQID"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + Step + "-" + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + Step + "-" + iQID + '-Stepield">' + Step + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + Step + "-" + iQID + '-EmployeeQID_iUIDField">' + EmployeeQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-EmployeeQID_NameField">' + EmployeeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-CauseQID_NameField">' + CauseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-StartField">' + Start + '</td>';
        if (Datepart !== "")
            rowdetails += '<td class="align-middle text-center" id ="' + Step + "-" + iQID + '-ValueField">' + Value + " ( " + Datepart + " )" + '</td>';
        else
            rowdetails += '<td class="align-middle text-center" id ="' + Step + "-" + iQID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-EndField">' + End + '</td>';
        rowdetails += '<td class="align-middle" id ="' + Step + "-" + iQID + '-CauseNotesField">' + CauseNotes + '</td>';


        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-dark text-white waves-effect waves-light m-2" name="' + Step + "|" + iQID + '" data-toggle="modal"  data-target="#managmentModal" data-whatever="@mdo" onclick="manageRequest(this.name);"><i class="fas fa-cogs"></i></a>';
        //end table row
        rowdetails += '</td>';


        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyRequests').append(rowdetails);
}

function manageRequest(Argu) {
    jQuery('#inputhiddenCurrentRequest').val(Argu);
}
function Approve_Request() {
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
    var Argu = jQuery('#inputhiddenCurrentRequest').val();
    var Argus = Argu.split('|', 2);
    let Step = Argus[0];
    let RequestQID = Argus[1];

    argument.push(Step);//Step     
    argument.push(RequestQID);//RequestQID   
    let ApproveReasonQID = jQuery('#selectApproveReasonQID').val();
    argument.push(ApproveReasonQID);//ApproveReasonQID     
    let ApproveNotes = jQuery('#textareaApproveNotes').val();
    argument.push(ApproveNotes);//ApproveNotes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrT/Requests_Approve.asmx/iHrT_Requests_Sp_Approve";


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
                //var req = JSON.parse(response.d);
                //AlertDissmissalText(req.iMessage, req.iClass, "#divRequest", "before");
                jQuery('#inputhiddenCurrentRequest').val('');
                jQuery("#" + Step + "-" + RequestQID + '-tr').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

function Reject_Request() {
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
    var Argu = jQuery('#inputhiddenCurrentRequest').val();
    var Argus = Argu.split('|', 2);
    let Step = Argus[0];
    let RequestQID = Argus[1];

    argument.push(Step);//Step     
    argument.push(RequestQID);//RequestQID     
    let ApproveReasonQID = jQuery('#selectApproveReasonQID').val();
    argument.push(ApproveReasonQID);//ApproveReasonQID     
    let ApproveNotes = jQuery('#textareaApproveNotes').val();
    argument.push(ApproveNotes);//ApproveNotes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrT/Requests_Approve.asmx/iHrT_Requests_Sp_Reject";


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
                //var req = JSON.parse(response.d);
                //AlertDissmissalText(req.iMessage, req.iClass, "#divRequest", "before");
                jQuery('#inputhiddenCurrentRequest').val('');
                jQuery("#" + Step + "-" + RequestQID + '-tr').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

function Skip_Request() {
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
    var Argu = jQuery('#inputhiddenCurrentRequest').val();
    var Argus = Argu.split('|', 2);
    let Step = Argus[0];
    let iQID = Argus[1];

    argument.push(Step);//Step     
    argument.push(iQID);//iQID     

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrT/Requests_Approve.asmx/iHrT_Requests_Skip_Sp_Qry";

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
                var req = JSON.parse(response.d);
                AlertDissmissalText(req.iMessage, req.iClass, "#divRequest", "before");
                jQuery('#inputhiddenCurrentRequest').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });

}

//selectCommands
function GetReasons() {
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
    var srv = "/iServices/Core/HrT/Reasons.asmx/iHrT_Reasons_Sp_Qry";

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
                ReasonsData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "before");
            }
        });
}

function ReasonsData(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectApproveReasonQID", "after");
        return;
    }

    let ReasonOption = '<optgroup id="optgroupApproveReasons" label="Reason List">\n';

    if (rows.iData.length === 0) {
        ReasonOption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"]
        var Name = row["Name"];
        ReasonOption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }

    ReasonOption += '</optgroup>';
    jQuery('#selectApproveReasonQID').append(ReasonOption);
}