jQuery(window).ready(
    function () {
        Init_Payroll_Slips_Employees();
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
    argument.push('ORDER BY iUID');//Order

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


        rowdetails += '<div class="col-md-6">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" name="'+iQID+'" onchange="showData(this.name);" class="custom-control-input" id="' + iQID + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + iQID + '">' + iUID + ' - ' + ContactQID_Name + '</label>'
        rowdetails += '</div>'
        rowdetails += '</div>'

        rowdetails += '<div class="col-md-6">'
        rowdetails += '<div class="alert alert-info alert-rounded d-none" id="p-' + iQID + '">'
        rowdetails += ContactQID_Name + ' is in progress'
        rowdetails += '</div >'
        rowdetails += '</div >'

    }

    $('#checkBox_list').append(rowdetails);

}

//Year
function SelectYearCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadYearQID').removeClass(["d-none"]);
    $('#Load').remove();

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
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_Qry";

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
                initYearCommands(response.d);
                jQuery('#loadYearQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let optgroupYears = '';

    if (rows.iData.length === 0) {
        optgroupYears += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let YearName = row["Name"];
        optgroupYears += '<option value="' + iQID + '">' + YearName + '</option>\n';
    }

    jQuery('#SelectYearQID').append(optgroupYears);
}

//Year Period
function SelectPeriodCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadPeriodQID').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let YearQID = jQuery('#SelectYearQID').val();

    if (YearQID == '') {

        return;
    }


    argument.push(YearQID);//YearQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_Qry";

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
                initYearPeriodCommands(response.d);
                jQuery('#loadPeriodQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearPeriodCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    $('#optgroupPeriodoptions').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let YearPeriodoption = '';

    if (rows.iData.length === 0) {
        YearPeriodoption += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PeriodName = row["Name"];
        YearPeriodoption += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
    }
    jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);
}

// calc BTN
function Calc() {

    jQuery('#checkBox_list input:checked').each(
        function () {

            let EmployeeQID = $(this).attr('id');
            let YearQID = jQuery('#SelectYearQID').val();
            let PeriodQID = jQuery('#SelectPeriodQID').val();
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

            argument.push(YearQID);//YearQID
            argument.push(PeriodQID);//PeriodQID
            argument.push('');//SID,
            argument.push(EmployeeQID);//EmployeeQID

            let Payroll = '';
            if ($("#Payroll").is(':checked')) {
                argument.push(true);//Payroll
            }
            else {
                argument.push(false);
            }
            let ActivityDetails = '';
            if ($("#ActivityDetails").is(':checked')) {
                argument.push(true);//ActivityDetails
            }
            else {
                argument.push(false);
            }
            let Activities = '';
            if ($("#Activities").is(':checked')) {
                argument.push(true);//Activities
            }
            else {
                argument.push(false);
            }
            let Loan = '';
            if ($("#Loan").is(':checked')) {
                argument.push(true);//Loan
            }
            else {
                argument.push(false);
            }
            let Formula = '';
            if ($("#Formula").is(':checked')) {
                argument.push(true);//Formula
            }
            else {
                argument.push(false);
            }
            
            var data = { Credential: arr, Data: argument };
            var datastr = JSON.stringify(data);
            var srv = "/iServices/Core/HR-sal/Payroll_Slip_Employees.asmx/Sal_Payroll_Slip_Employees_Calc";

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
                        $("#p-" + EmployeeQID + "").addClass(["d-none"]);
                    },
                    error: function (response, status, err) {
                        AlertDissmissalText(err, "Danger", "#divEmployees", "before");
                    }
                });


        });

}

function showData(Data) {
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
    let Year = jQuery('#SelectYearQID').val();
    let Period = jQuery('#SelectPeriodQID').val();

    if (Year == '' || Period == '') {
        return;
    }
    argument.push(Year);//YearQID
    argument.push(Period);//Period
    argument.push('');//SlipSID
    argument.push(Data);//EmployeeQID
    argument.push('');//SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Payroll_Slip_Employee_Data.asmx/Sal_Payroll_Slip_Employee_Data_Qry";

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
                DataView(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });
}
function DataView(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyData').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let SID = row["SID"];
        let DateTime = row["DateTime"];
        let Value = row["Value"];
        let Notes = row["Notes"];
        let ElementQID_Name = row["ElementQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-ElementQID_NameField">' + ElementQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + SID + '-NotesField">' + Notes + '</td>';
       
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyData').append(rowdetails);

}
//init
function Init_Payroll_Slips_Employees() {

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
                SelectYearCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}