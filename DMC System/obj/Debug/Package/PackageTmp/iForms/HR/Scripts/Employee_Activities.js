jQuery(window).ready(
    function () {
        InitEmployeeActivities();
    }
);
//QRY Employee Names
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
    argument.push('');//Keyword
    argument.push('');//Order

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
                jQuery("#LoadEmployee").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployee", "before");
            }
        });


}
function ShowEmployees(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployee", "before");
        return;
    }

    jQuery('#optgroupemployeeoptions').remove();
    let employeeoption = '<optgroup id="optgroupemployeeoptions" label="Employee List">\n';

    if (rows.iData.length === 0) {
        employeeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID_Name = row["ContactQID_Name"];
        employeeoption += '<option value="' + iQID + '">' + iUID + ' - ' + ContactQID_Name + '</option>\n';

    }
    employeeoption += '</optgroup>';
    jQuery('#SelectEmployee').append(employeeoption);

}

//QRY Employee Activities
function Employee_Activities_qry() {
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



    let Employee = $('#SelectEmployee').val();

    if (Employee !== null) {
        argument.push(Employee);
    }
    else {
        argument.push('');//EmployeeQID
    }

    argument.push('');//Date
    argument.push('');//HolidayQID
    //argument.push('');//iAccountQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    let Where = '';
    let FromDate = $('#inputFromDate').val();
    let ToDate = $('#inputToDate').val();

    if (FromDate != '') {
        FromDate = new Date(FromDate);
        let fmonth = FromDate.getMonth() + 1;
        Where = "Date >= \'" + FromDate.getFullYear() + "-" + fmonth + "-" + FromDate.getDate() + "\'";
    }

    if (FromDate != '' && ToDate != '') {
        ToDate = new Date(ToDate);
        let tmonth = ToDate.getMonth() + 1;
        Where += " and Date <= \'" + ToDate.getFullYear() + "-" + tmonth + "-" + ToDate.getDate() + "\'";
    }
    else if (ToDate != '') {
        ToDate = new Date(ToDate);
        let tmonth = ToDate.getMonth() + 1;
        Where = " Date <= \'" + ToDate.getFullYear() + "-" + tmonth + "-" + ToDate.getDate() + "\'";
    }

    argument.push(Where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activities.asmx/HR_Att_Employee_Activities_Qry";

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
                //Employees_Qry();
                Show_Employees_Activities_Results(response.d);
                Show_Employees_Activities(response.d);
                ViewSelectCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}
function Show_Employees_Activities(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyEmployeeActivities').html('');//

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var EmployeeQID = row["EmployeeQID"];
        var Shifts = row["Shifts"];
        var Activities = row["Activities"];
        var Date = row["Date"];
        let DateSplit = Date.split(' ', 2);
        let Date_Date = DateSplit[0];

        var Off = row["Off"];
        var HolidayQID = row["HolidayQID"];
        var BeforeOvertime = row["BeforeOvertime"];
        var AfterOvertime = row["AfterOvertime"];
        var ActivityBeforeOvertime = row["ActivityBeforeOvertime"];
        var ActivityAfterOvertime = row["ActivityAfterOvertime"];
        var RealWorkTime = row["RealWorkTime"];
        var ActivityTime = row["ActivityTime"];
        var LateTime = row["LateTime"];
        var EarlyTime = row["EarlyTime"];
        var ActivityLateTime = row["ActivityLateTime"];
        var ActivityEarlyTime = row["ActivityEarlyTime"];
        var Absent = row["Absent"];
        var HolidayQID_Name = row["HolidayQID_Name"];

        if (Off == 'True') {
            rowdetails += '<tr class="align-content-center table-success" id="' + EmployeeQID + '-tr">';
        }

        else if (Absent == 'True') {
            rowdetails += '<tr class="align-content-center table-danger" id="' + EmployeeQID + '-tr">';
        }

        else {
            rowdetails += '<tr class="align-content-center" id="' + EmployeeQID + '-tr">';
        }

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-DateField">' + Date_Date + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-ShiftsField">' + Shifts + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-ActivitiesField">' + Activities + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-AbsentField">' + Absent + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-OffField">' + Off + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-HolidayQID_NameField">' + HolidayQID_Name + '</td>';

        if (AfterOvertime != '00:00:00') {
            rowdetails += '<td class="align-middle"  style="background-color:lawngreen"  id ="' + EmployeeQID + '-AfterOvertimeField">' + AfterOvertime + '</td>';
        }

        else {
            rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-AfterOvertimeField">' + AfterOvertime + '</td>';
        }
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-RealWorkTimeField">' + RealWorkTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-ActivityTimeField">' + ActivityTime + '</td>';
        if (LateTime != '00:00:00') {
            rowdetails += '<td class="align-middle" style="background-color:yellow; color:red;" id ="' + EmployeeQID + '-LateTimeField">' + LateTime + '</td>';
        }

        else{
            rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-LateTimeField">' + LateTime + '</td>';
        }
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-EarlyTimeField">' + EarlyTime + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + EmployeeQID + '" onclick="Employee_Activities_Details_qry(this.name, \'' + Date + '\'); Employee_Activities(this.name, \'' + Date + '\'); Employee_Details(this.name)" data-toggle="modal" data-target="#moreDefModal"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';
        ;

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyEmployeeActivities').append(rowdetails);
}
function Show_Employees_Activities_Results(result) {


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
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let EmployeeQID = row["EmployeeQID"];
    //let EmployeeQID_Name = row["EmployeeQID_Name"];  

    if (EmployeeQID !== "") {
        let employeeoption = '<option id="selectedemployeeOption" value=">' + '</option>\n';
        jQuery('#SelectEmployee').append(employeeoption);
        jQuery('#SelectEmployee').val(EmployeeQID);
        $("#SelectEmployee").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}
/*//function clearForm() {
//    $("#SelectEmployee").val($("#SelectEmployee option:first").val());
//    $("#SelectEmployee").trigger('change');
//    jQuery('#selectedemployeeOption').remove();
//    jQuery('#optgroupemployeeoptions').remove();
//}*/

//QRY Employee Activity Details
function Employee_Details(EmployeeQID) {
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
    let Employee = EmployeeQID;


    if (Employee !== null) {
        argument.push(Employee);
    }
    else {
        argument.push('');//EmployeeQID
    }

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
    argument.push('');//Keyword
    argument.push('');//Order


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
                Show_Employee_Details(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}
function Show_Employee_Details(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var Name = row["ContactQID_Name"];
    var iUID = row["iUID"];

    $('#labelName').text(Name)
    $('#labelEmployeeiUID').text(iUID)
}

function Employee_Activities(EmployeeQID, Date) {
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
    // let Employee = EmployeeQID;


    //if (Employee !== null) {
    //    argument.push(Employee);
    //}
    //else {
    //    argument.push('');//EmployeeQID
    //}
    if (jQuery('#SelectEmployee').val() !== '') {
        EmployeeQID = jQuery('#SelectEmployee').val();
    }
    argument.push(EmployeeQID);//EmployeeQID

    let selectedDate = Date;
    argument.push(selectedDate);//Date
    argument.push('');//Holiday
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activities.asmx/HR_Att_Employee_Activities_Qry";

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
                Show_Employee_Activity(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}
function Show_Employee_Activity(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }


    for (c = 0; c < rows.iData.length; ++c) {


        var row = rows.iData[c];
        var EmployeeQID = row["EmployeeQID"];
        var Off = row["Off"];
        var HolidayQID = row["HolidayQID"];
        var BeforeOvertime = row["BeforeOvertime"];
        var AfterOvertime = row["AfterOvertime"];
        var ActivityBeforeOvertime = row["ActivityBeforeOvertime"];
        var ActivityAfterOvertime = row["ActivityAfterOvertime"];
        var RealWorkTime = row["RealWorkTime"];
        var ActivityTime = row["ActivityTime"];
        var LateTime = row["LateTime"];
        var EarlyTime = row["EarlyTime"];
        var ActivityLateTime = row["ActivityLateTime"];
        var ActivityEarlyTime = row["ActivityEarlyTime"];
        var Absent = row["Absent"];

        // let TActivityBeforeOvertime = new time(ActivityBeforeOvertime);
        //let TimeActivityBeforeOvertime = ActivityBeforeOvertime.format('HH:MM:SS');

        //let ActivityAfterOvertime = new Date();
        //let RealWorkTime = new Date();
        //let ActivityTime = new Date();
        //let LateTime = new Date();
        //let EarlyTime = new Date();
        //let ActivityLateTime = new Date();
        //let ActivityEarlyTime = new Date();

        $('#RealTimeTime').text(RealWorkTime);
        $('#RealTimeLate').text(LateTime);
        $('#RealTimeEarly').text(EarlyTime);
        $('#RealTimeBeforeOvertime').text(BeforeOvertime);
        $('#RealTimeAfterOvertime').text(AfterOvertime);
        $('#ActivityTime').text(ActivityTime);
        $('#ActivityLate').text(ActivityLateTime);
        $('#ActivityEarly').text(ActivityEarlyTime);
        $('#ActivityBeforeOvertime').text(ActivityBeforeOvertime);
        $('#ActivityAfterOvertime').text(ActivityAfterOvertime);

        $('#labelHolidayQID_Name').text(HolidayQID);

        if (Off === 'true' || Off === 'True') {
            $('#labelOff').text('Day Off');
        }
        else {
            $('#labelOff').text('');
        }

        if (Off === 'false' || Off === 'False') {
            $('#labelAbsent').text('Absent');
        }
        else {
            $('#labelAbsent').text('');
        }

    }
}

function Employee_Activities_Details_qry(EmployeeQID, Date) {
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
    let Employee = EmployeeQID;


    if (Employee !== null) {
        argument.push(Employee);
    }
    else {
        argument.push('');//EmployeeQID
    }

    let selectedDate = Date;
    argument.push(selectedDate);//Date
    argument.push('');//SID
    argument.push('');//ShiftQID
    argument.push('');//ActivityQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Details.asmx/HR_Att_Emp_Act_Det_Qry";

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
                Show_Employees_Activities_Details(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}
function Show_Employees_Activities_Details(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyEmployeeActivityDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }


    var rownumber = 1;

    var subrowdetail = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let EmployeeQID = row["EmployeeQID"];
        let ShiftQID_Name = row["ShiftQID_Name"];
        let ActivityQID_Name = row["ActivityQID_Name"];
        let Type = row["Type"];
        let StartTime = row["StartTime"];
        let Start = row["Start"];
        let EndTime = row["EndTime"];
        let End = row["End"];
        let Date = row["Date"];

        //let StartTimeSplit = StartTime.split(' ', 2);

        //if (StartTime === null || StartTime === 'undefined' || StartTime === 'Select')
        //    let StartTime_Time = null
        //else
        let StartTimeSplit = StartTime.split(' ', 2);
        let StartTime_Date = StartTimeSplit[0];
        let StartTime_Time = StartTimeSplit[1];

        let StartSplit = Start.split(' ', 2);
        let Start_Date = StartSplit[0];
        let Start_Time = StartSplit[1];

        let EndTimeSplit = EndTime.split(' ', 2);
        let EndTime_Date = EndTimeSplit[0];
        let EndTime_Time = EndTimeSplit[1];

        let EndSplit = End.split(' ', 2);
        let End_Date = EndSplit[0];
        let End_Time = EndSplit[1];

        let DateSplit = Date.split(' ', 2);
        let Date_Date = DateSplit[0];
        let Date_Time = DateSplit[1];

        
        subrowdetail += '<tr class="align-content-center" id="' + EmployeeQID + '-tr">';
        subrowdetail += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        if (Type == 'A') {
            subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';
        }
        else if (Type == 'S') {

            subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-ShiftQID_NameField">' + ShiftQID_Name + '</td>';
        }
        subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-TypeField">' + Type + '</td>';
        subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-StartTime_TimeField">' + StartTime_Time + '</td>';
        subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-Start_TimeField">' + Start_Time + '</td>';
        subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-EndTime_TimeField">' + EndTime_Time + '</td>';
        subrowdetail += '<td class="align-middle" id ="' + EmployeeQID + '-End_TimeField">' + End_Time + '</td>';

        //end table row
        subrowdetail += '</td>';

        rownumber++;
        subrowdetail += '</tr>';

        $('#labelDate').text(Date_Date)


    }
    $('#tbodyEmployeeActivityDetails').append(subrowdetail);
}

//init
function InitEmployeeActivities() {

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
                Employee_Activities_qry();
                Employees_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}