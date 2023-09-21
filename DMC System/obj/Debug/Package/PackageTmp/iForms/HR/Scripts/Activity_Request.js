
jQuery(window).ready(
    function () {
        Init_Activity_Req();
    }
);

//Show Employees
function Employees_Qry() {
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
    argument.push('');//ContactQID
    argument.push('');//JobQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CurrencyQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword + '%');//Keyword
    //argument.push('');//Keyword
    argument.push('ORDER BY ContactQID_Name');//Order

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
                ShowEmployees(response.d);
               //Select_All_or_reverse(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
}
function ShowEmployees(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#checkBox_list').html('');


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID_Name = row["ContactQID_Name"];       

        rowdetails += '<div class="col-md-8">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input checkemployee" id="' + iQID + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + iQID + '">' + iUID + ' - ' + ContactQID_Name + '</label>'
        rowdetails += '</div>'
        rowdetails += '</div >'      

        rowdetails += '<div class="col-md-8">'
        rowdetails += '<div class="alert alert-info alert-rounded d-none" id="p-' + iQID + '">'
        rowdetails += ContactQID_Name + ' is in progress'
        rowdetails += '</div >'
        rowdetails += '</div >'      

    }    

    $('#checkBox_list').append(rowdetails);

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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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

    jQuery('#checkBox_list input:checked').each
        (
        function () {

            let EmployeeQID = $(this).attr('id');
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

            $("#p-" + EmployeeQID + "").removeClass(["d-none"]);

            var argument = [];

            argument.push('true');//Admin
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
                        $("#" + EmployeeQID + "").prop("checked", false);
                        //
                        $("#p-" + EmployeeQID + "").addClass(["d-none"]);

                        requestdone(response.d);
                        $('#ShowMyRequestTable').removeClass(["d-none"]);
                        
                       /* AlertDissmissalText("Request sent successfully!", "Success", "#requestsuccessmsg", "before");*/
                    },
                    error: function (response, status, err) {
                        AlertDissmissalText(err, "Danger", "#divEmployees", "before");
                    }
                });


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
        /* AlertDissmissalText(msg, cls, "#SuccessMsg", "before");*/
        else {
            AlertDissmissalText("Request sent successfully!", "Success", "#requestsuccessmsg", "before");
            ShowMyRequest(RequestQID, EmployeeQID, ActivityQID);

        }
        return;
    }

    //$('#cancelrequest input:button').click(CancelRequest(RequestQID));
    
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
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });

}

function viewMyRequestGrid(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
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
        rowdetails += '<td class="align-middle" id ="' + iQID + '-EmployeeQID_NameField">' + EmployeeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-EmployeeQID_iUIDField">' + EmployeeQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';
       
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyViewRequest').append(rowdetails);
}

function tryingSelectAll() {

    if ($("#checkboxSelectAll").is(':checked')) {

        jQuery('#checkBox_list input:checkbox:not(:checked)').each
            (
                function () {

                    let EmployeeQID = $(this).attr('id');


                    $("#" + EmployeeQID + "").prop("checked", true);

                }
        )

    }

  
}

function tryreverseselect() {
    if ($("#checkboxReverseSelected").is(':checked')) {

        jQuery('#checkBox_list input:checkbox').each
            (
                function () {

                    let EmployeeQID = $(this).attr('id');

                    if ($("#" + EmployeeQID + "").is(':checked')) {
                        $("#" + EmployeeQID + "").prop("checked", false);
                    }
                    else {
                        $("#" + EmployeeQID + "").prop("checked", true);
                    }

                }
            )

    }
}

function Select_All_or_reverse(result) {

    if ($("#checkboxSelectAll").is(':checked'))
    {
        jQuery('#checkBox_list').attr('checked', true);
            //$('#checkBox_list').prop("checked", true);
            //$("#p-" + iQID + "").removeClass(["d-none"]);
    }
  
      
    if ($("#checkboxReverseSelected").is(':checked')) {
       
        if ($("#" + iQID + "").prop("checked", false)) {
            $("#" + iQID + "").prop("checked", true);
            $("#p-" + iQID + "").removeClass(["d-none"]);

        }
        else if ($("#" + iQID + "").prop("checked", true)) {
            $("#" + iQID + "").prop("checked", false);
            $("#p-" + iQID + "").addClass(["d-none"]);

        }
    }   

        Employees_Qry();
    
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
                AlertDissmissalText("Your Request is Canceld!", "Warning", "#divEmployees", "before");
                $('#ShowMyRequestTable').addClass(["d-none"])
                $('#CurrentRequestQID').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
    
}

//init
function Init_Activity_Req() {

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
                Employees_Qry();
                Activities_Qry();
                Shift_Qry();
                Causes_Qry();
                //Select_All_or_reverse();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
