jQuery(window).ready(
    function () {
        CheckEmployee();
        initMainStyle();
    }
);

function initMainStyle() {
    $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
    $(".left-sidebar").attr("data-sidebarbg", "skin6");
    $(".logo-text").text("Employee");
    $(".dt-button").addClass("btn btn-info");
}

/* ============================
   DAY NAME helpers (English)
   ============================ */
// DAY NAME: flexible parser to moment()
function parseFlexibleDateToMoment(v) {
    if (!v) return moment.invalid();
    if (typeof v !== "string") return moment(v);

    // /Date(1694736000000)/
    var m = v.match(/\/Date\((\d+)\)\//);
    if (m) return moment(parseInt(m[1], 10));

    // Try common formats strictly first
    var mm = moment(v, ["YYYY-MM-DD", "DD/MM/YYYY", "MM/DD/YYYY", "YYYY/MM/DD"], true);
    if (mm.isValid()) return mm;

    // Fallback to loose parse
    return moment(v);
}

// DAY NAME: keep original date text and append English weekday
function formatDateWithDayEn(raw) {
    var m = parseFlexibleDateToMoment(raw);
    if (!m.isValid()) return raw || "";
    var day = m.locale('en').format('dddd');
    return (raw || "") + " (" + day + ")";
}

// DAY NAME: used also by the modal header if needed
function getDayName(dateStr) {
    var m = parseFlexibleDateToMoment(dateStr);
    return m.isValid() ? m.locale('en').format('dddd') : "";
}
/* ============================ */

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
                GetCurrentYear();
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
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}

function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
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

        let EmployeeQID = $('#inputhiddeniQID').val(iQID)


        if (employee === '') {
            $('#inputhiddenEmployee').val(iQID);
            Employee_Activities_Qry();
        }
        Employees_Qry();

    }
}

function Employee_Activities_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#ActivityLoad").removeClass("d-none");

    var argument = [];
    //let EmployeeQID = $('#inputhiddeniQID').val();
    let EmployeeQID = $('#SelectEmployee').val() || $('#inputhiddeniQID').val();
    argument.push(EmployeeQID); //EmployeeQID
    argument.push(''); //Date
    argument.push(''); //HolidayQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    let DefFromDate = $('#inputhiddeniDefFromDate').val();
    let DefToDate = $('#inputhiddeniDefToDate').val();

    if ($('#inputDefFromDate').val() !== "" && $('#inputDefToDate').val() !== "") {
        DefFromDate = $('#inputDefFromDate').val();
        DefToDate = $('#inputDefToDate').val();
        $('#lblActivityPeriod').text(DefFromDate + " - " + DefToDate);
    }

    argument.push(DefFromDate); //DefFromDate
    argument.push(DefToDate); //DefToDate

    activityLbl(DefFromDate, DefToDate);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrT/Employee_Activities.asmx/iHrT_Employee_Activities_Sp_Qry";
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
                $("#ActivityLoad").addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowActivities(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyActivities').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }
    /*
     *<th>Date</th>
    <th>Activity Type</th>
    <th>Off</th>
    <th>Holiday</th>
    <th>Overtime</th>
    <th>Real Time</th>
    <th>Late Time</th>
    <th>Absent</th>
     */

    let rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let EmployeeQID = row["EmployeeQID"];
        let Date = row["Date"];
        let Off = row["Off"];
        let BeforeOvertime = row["BeforeOvertime"];
        let AfterOvertime = row["AfterOvertime"];
        let RealWorkTime = row["RealWorkTime"];
        let ActivityCount = row["ActivityCount"];
        let Late = row["Late"];
        let LateTime = row["LateTime"];
        let Absent = row["Absent"];
        let HolidayQID_Name = row["HolidayQID_Name"];
        let Shifts = row["Shifts"];
        let Activities = row["Activities"];
        let EmployeeQID_Name = row["EmployeeQID_Name"]


        let activityType = '';

        let before = moment.duration(BeforeOvertime, ['h', 'm']);
        let after = moment.duration(AfterOvertime, ['h', 'm']);

        let totalOvertime = after.subtract(before);
        totalOvertime = moment(moment.unix(totalOvertime).utc(), 'hmmss').format("HH:mm:ss");

        rowdetails += '<tr class="align-content-center" id="' + EmployeeQID + "|" + Date + '-tr">';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-EmployyNameField">' + EmployeeQID_Name + '</td>';
        // DAY NAME: show date + (Monday) in English
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-DateField">' + formatDateWithDayEn(Date) + '</td>';

        if (Off === 'True') { rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-OffField">' + '<i class="mr-2 mdi mdi-check"></i>' + '</td>'; }
        else { rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-OffField"></td>'; }
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-HolidayQID_NameField">' + HolidayQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-OvertimeField">' + totalOvertime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-RealTimeField">' + RealWorkTime + '</td>';

        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-LateTimeField">' + Late + '</td>';

        if (Absent === 'True') { rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-AbsentField">' + '<i class="mr-2 mdi mdi-check"></i>' + '</td>'; }
        else { rowdetails += '<td class="align-middle" id ="' + EmployeeQID + "|" + Date + '-AbsentField"></td>'; }

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + EmployeeQID + "," + Date + '" onclick="Employee_Activities_View(this.name);" data-toggle="modal" data-target=".bs-showActivity-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';
        rowdetails += '</tr>';
    }
    $('#tbodyActivities').append(rowdetails);
}

function Employee_Activities_View(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let EmployeeQID = Argus[0];
    let Date = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(EmployeeQID);//EmployeeQID
    argument.push(Date);//Date
    argument.push(''); //HolidayQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrT/Employee_Activities.asmx/iHrT_Employee_Activities_View";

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
                ViewActivity(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });


}

function ViewActivity(result) {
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
    let Date = row["Date"];
    let Off = row["Off"];
    let HolidayQID = row["HolidayQID"];
    let HolidayQID_Name = row["HolidayQID_Name"];
    let BeforeOvertime = row["BeforeOvertime"];
    let AfterOvertime = row["AfterOvertime"];
    let ActivityBeforeOvertime = row["ActivityBeforeOvertime"];
    let ActivityAfterOvertime = row["ActivityAfterOvertime"];
    let RealWorkTime = row["RealWorkTime"];
    let ActivityTime = row["ActivityTime"];
    let ActivityCount = row["ActivityCount"];
    let Late = row["Late"];

    let LateTime = row["LateTime"];
    let EarlyTime = row["EarlyTime"];
    let ActivityLateTime = row["ActivityLateTime"];
    let ActivityEarlyTime = row["ActivityEarlyTime"];
    let Absent = row["Absent"];
    jQuery('#inputhiddenEmployeeActivity').val(EmployeeQID + ',' + Date);
    let Employee_Activity = jQuery('#inputhiddenEmployeeActivity').val();

    // Modal header: keep English day name
    jQuery('#labelDate').text(getDayName(Date) + ' ' + Date);

    jQuery('#labelHolidayQID_Name').text(HolidayQID_Name);
    jQuery('#labelBeforeOvertime').text(BeforeOvertime);
    jQuery('#labelAfterOvertime').text(AfterOvertime);
    jQuery('#labelActivityBeforeOvertime').text(ActivityBeforeOvertime);
    jQuery('#labelActivityAfterOvertime').text(ActivityAfterOvertime);
    jQuery('#labelRealWorkTime').text(RealWorkTime);
    jQuery('#labelActivityTime').text(ActivityTime);
    jQuery('#labelLateTime').text(LateTime);
    jQuery('#labelEarlyTime').text(EarlyTime);
    jQuery('#labelActivityLateTime').text(ActivityLateTime);
    jQuery('#labelActivityEarlyTime').text(ActivityEarlyTime);

    if (Off === 'False')
        jQuery('#labelOff').html('<i class="text-danger">X</i> No');
    if (Off === 'True')
        jQuery('#labelOff').html('<i class="text-success">✓</i> Yes');

    if (Absent === 'False')
        jQuery('#labelAbsent').html('<i class="text-danger">X</i> No');
    if (Absent === 'True')
        jQuery('#labelAbsent').html('<i class="text-success">✓</i> Yes');
    if (Employee_Activity != '' || Employee_Activity != undefined || Employee_Activity != 'undefined') {
        Employee_Activity_Details_Qry(EmployeeQID, Date);
    }

}

function clear() {
    jQuery('#labelDate').text('');
    jQuery('#inputhiddenEmployeeActivity').val('');

    jQuery('#labelHolidayQID_Name').text('');
    jQuery('#labelBeforeOvertime').text('');
    jQuery('#labelAfterOvertime').text('');
    jQuery('#labelActivityBeforeOvertime').text('');
    jQuery('#labelActivityAfterOvertime').text('');
    jQuery('#labelRealWorkTime').text('');
    jQuery('#labelActivityTime').text('');
    jQuery('#labelLateTime').text('');
    jQuery('#labelEarlyTime').text('');
    jQuery('#labelActivityLateTime').text('');
    jQuery('#labelActivityEarlyTime').text('');
    jQuery('#labelAbsent').html('');
    jQuery('#labelOff').html('');
}

function clearFilters() {
    $('#inputDefFromDate').val('');
    $('#inputDefToDate').val('');
}


function Employee_Activity_Details_Qry(argu1, argu2) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#DetailLoad").removeClass("d-none");

    var argument = [];
    argument.push(argu1); //EmployeeQID
    argument.push(argu2); //Date
    argument.push(''); //SID
    argument.push(''); //ShiftQID
    argument.push(''); //ActivityQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrT/Employee_Activity_Details.asmx/iHrT_Employee_Activity_Details_Sp_Qry";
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
                ShowDetails(response.d);
                $("#DetailLoad").addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowDetails(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }

    $('#tbodyActivityDetail').html('');
    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let Type = row["Type"];
        let ShiftQID_Name = row["ShiftQID_Name"];
        let ActivityQID_Name = row["ActivityQID_Name"];
        let StartTime = row["StartTime"];
        let Start = row["Start"];
        let Late = row["Late"];
        let EndTime = row["EndTime"];
        let End = row["End"];
        let BeforeOvertime = row["BeforeOvertime"];
        let AfterOvertime = row["AfterOvertime"];
        let CheckIn = row["In"];
        let CheckOut = row["Out"];
        let EmployeeQID_Name = row["EmployeeQID_Name"]

        let before = moment.duration(BeforeOvertime, ['h', 'm']);
        let after = moment.duration(AfterOvertime, ['h', 'm']);

        let totalOvertime = after.subtract(before);
        totalOvertime = moment(moment.unix(totalOvertime).utc(), 'hmmss').format("HH:mm:ss");

        Start = moment(Start).format('hh:mm A');
        End = moment(End).format('hh:mm A');

        if (Start === 'Invalid date') Start = '';
        if (End === 'Invalid date') End = '';

        rowdetails += '<tr class="align-content-center">';

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        if (ShiftQID_Name !== '' || ShiftQID_Name !== "" || ShiftQID_Name !== undefined || ShiftQID_Name !== "undefined")
            rowdetails += '<td class="align-middle">' + ShiftQID_Name + " - " + Type + '</td>';
        else if (ActivityQID_Name !== '' || ActivityQID_Name !== "" || ActivityQID_Name !== undefined || ActivityQID_Name !== "undefined")
            rowdetails += '<td class="align-middle">' + ActivityQID_Name + " - " + Type + '</td>';

        rowdetails += '<td class="align-middle">' + moment(StartTime).format('hh:mm A') + '</td>';
        rowdetails += '<td class="align-middle">' + Start + '</td>';
        rowdetails += '<td class="align-middle">' + moment(moment.unix(Late).utc(), 'hmmss').format("HH:mm:ss") + '</td>';
        rowdetails += '<td class="align-middle">' + moment(EndTime).format('hh:mm A') + '</td>';
        rowdetails += '<td class="align-middle">' + End + '</td>';
        rowdetails += '<td class="align-middle">' + totalOvertime + '</td>';
        rowdetails += '<td class="align-middle">' + CheckIn + '</td>';
        rowdetails += '<td class="align-middle">' + CheckOut + '</td>';
        rownumber++;
        rowdetails += '</tr>';

    }
    $('#tbodyActivityDetail').append(rowdetails);
}

function activityLbl(FromDate, ToDate) {

    if (FromDate === "" && ToDate === "") {
        let currentMOnth = new Date();
        let lblTxt = getMonthName(currentMOnth) + " - " + new Date().getFullYear();
        $('#lblActivityPeriod').text(lblTxt);
    }
    else $('#lblActivityPeriod').text(FromDate + " - " + ToDate);
}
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
    let EmployeeQID = $('#inputhiddeniQID').val();   // ✔ أخذ القيمة صحيح
    let Where = `ManagerQID = '${EmployeeQID}'`;
    argument.push(Where);   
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