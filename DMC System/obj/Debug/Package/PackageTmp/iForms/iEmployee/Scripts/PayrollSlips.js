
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
                GetCurrentYear();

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
                AlertDissmissalText(err, "Danger", "#divEmployeePayroll", "before");
            }
        });
}

function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeePayroll", "before");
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

        if (employee === '' || employee === undefined || employee === 'undefined') {
            $('#inputhiddenEmployee').val(iQID);
            SelectSalaryPeriodsCommands();
            if ($('#inputhiddeniCurrentYearPeriod').val() !== '' || $('#inputhiddeniCurrentYearPeriod').val() !== undefined || $('#inputhiddeniCurrentYearPeriod').val() !== 'undefined')
                Employee_Payroll_Slip();
           
        }
    }
}


//Payroll Periods
function SelectSalaryPeriodsCommands() {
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
    argument.push($('#inputhiddenEmployee').val());//EmployeeQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
        
    var srv = "/iServices/Users/iUsers.asmx/iHrP_Year_Periods_Qry";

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
                initSelectSalaryPeriodsCommands(response.d);
                jQuery('#loadPayrollPeriod').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSalaryPeriod", "after");
            }
        });


}

function initSelectSalaryPeriodsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSalaryPeriod", "after");
        return;
    }

    let periodoption = '';

    if (rows.iPeriods.length === 0) {
        periodoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iPeriods.length; ++z) {
        let row = rows.iPeriods[z];
        let YearQID = row["YearQID"];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let YearQID_Name = row["YearQID_Name"];
        periodoption += '<option value="' + YearQID + "|" + iQID + '">' + YearQID_Name + " - " + Name + '</option>\n';
    }
    jQuery('#SelectSalaryPeriod').append(periodoption);
}

function Employee_Payroll_Slip() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let CurrentPeriod = $('#inputhiddeniCurrentYearPeriod').val();

    var Argus = CurrentPeriod.split('|', 2);
    let YearQID = Argus[0];
    let PeriodQID = Argus[1];
    let EmployeeQID = $('#inputhiddenEmployee').val();

    var argument = [];

    let SalaryPeriod = $('#SelectSalaryPeriod').val();
    if (SalaryPeriod !== "")
    {
        let Argus = SalaryPeriod.split('|', 2);
        YearQID = Argus[0];
        PeriodQID = Argus[1];
    }
        

    argument.push(YearQID);//YearQID
    argument.push(PeriodQID);//PeriodQID
    argument.push('');//SID
    argument.push(EmployeeQID); //EmployeeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrS/Payroll_Slip_Employees.asmx/iHrS_Payroll_Slip_Employees_Sp_Qry";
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
                ShowPayrollSlips(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeePayroll", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Payroll_Slip_Employees_Qry(Argu) {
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

    let YearQID;
    let PeriodQID;
    let EmployeeQID;

    let SalaryPeriod = Argu;
    if (SalaryPeriod !== "") {
        let Argus = SalaryPeriod.split('|', 2);
        YearQID = Argus[0];
        PeriodQID = Argus[1];
        EmployeeQID = $('#inputhiddenEmployee').val();
    }

    argument.push(YearQID);//YearQID
    argument.push(PeriodQID);//PeriodQID
    argument.push('');//SID
    argument.push(EmployeeQID); //EmployeeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrS/Payroll_Slip_Employees.asmx/iHrS_Payroll_Slip_Employees_Sp_Qry";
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
                ShowPayrollSlips(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeePayroll", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowPayrollSlips(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    $('#labelGrossValue').text('00.00');
    $('#labelEarning').text('00.00');
    $('#labelDeduction').text('00.00');
    $('#labelPositive').text('00.00');
    $('#labelNegative').text('00.00');
    $('#labelNetValue').text('00.00');
    $('#labelPaid').text('00.00');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeePayroll", "before");
        return;
    }

    if (rows.iData.length === 0)
    {
        $("#divPayrollSlips").addClass("d-none");
        $("#divNoData").removeClass("d-none");
    }
    else
    {
        $("#divPayrollSlips").removeClass("d-none");
        $("#divNoData").addClass("d-none");


        if (rows.iData.length === 1) {
            $("#btnPayrollDetails").removeClass("d-none");
            $("#divPayroll").addClass("d-none");

            let row = rows.iData[0];
            let YearQID = row["YearQID"];
            let PeriodQID = row["PeriodQID"];
            let SID = row["SID"];
            let EmployeeQID = row["EmployeeQID"];
            let GrossValue = row["GrossValue"];
            let LocalGrossValue = row["LocalGrossValue"];
            let Earning = row["Earning"];
            let LocalEarning = row["LocalEarning"];
            let Deduction = row["Deduction"];
            let LocalDeduction = row["LocalDeduction"];
            let Positive = row["Positive"];
            let LocalPositive = row["LocalPositive"];
            let Negative = row["Negative"];
            let LocalNegative = row["LocalNegative"];
            let NetValue = row["NetValue"];
            let LocalNetValue = row["LocalNetValue"];
            let Paid = row["Paid"];
            let LocalPaid = row["LocalPaid"];
            let Neither = row["Neither"];

            $("#payrollLbls").removeClass("d-none");


            $('#labelGrossValue').text(GrossValue);
            $('#labelEarning').text(Earning);
            $('#labelDeduction').text(Deduction);
            $('#labelPositive').text(Positive);
            $('#labelNegative').text(Negative);
            $('#labelNetValue').text(NetValue);
            $('#labelPaid').text(Paid);

            jQuery('#btnPayrollDetails').attr('name', YearQID + "|" + PeriodQID + "|" + SID + "|" + EmployeeQID);
        }
        if (rows.iData.length > 1) {
            $("#payrollLbls").addClass("d-none");
            $("#divPayroll").removeClass("d-none");
            $("#btnPayrollDetails").addClass("d-none");

            var row = rows.iData;
            $('#tablePeriodPayroll').dataTable({
                destroy: true,
                data: row,
                sort: true,
                pageLength: 20,
                dom: 'Bfrtip',
                columns: [
                    { 'data': 'GrossValue' },
                    { 'data': 'Earning' },
                    { 'data': 'Deduction' },
                    { 'data': 'Positive' },
                    { 'data': 'Negative' },
                    { 'data': 'NetValue' },
                    { 'data': 'Paid' },
                ],
                buttons: [
                    'copy', 'csv', 'excel', {
                        'extend': 'pdfHtml5'
                    }, 'print'
                ]
            })
            $(".dt-button").addClass("btn btn-info");
            let TotalGrossValue = 0;
            let TotalEarning = 0;
            let TotalDeduction = 0;
            let TotalPositive = 0;
            let TotalNegative = 0;
            let TotalNetValue = 0;
            let TotalPaid = 0;

            let gridRows = document.querySelectorAll("#tablePeriodPayroll tbody tr");

            for (z = 0; z < rows.iData.length; ++z) {
                let row = rows.iData[z];
                let gidRow = gridRows[z];
                if (gidRow !== undefined)
                    gidRow.setAttribute('name', YearQID + "|" + PeriodQID + "|" + SID + "|" + EmployeeQID);

            }

            $('#labelGrossValue').text(TotalGrossValue);
            $('#labelEarning').text(TotalEarning);
            $('#labelDeduction').text(TotalDeduction);
            $('#labelPositive').text(TotalPositive);
            $('#labelNegative').text(TotalNegative);
            $('#labelNetValue').text(TotalNetValue);
            $('#labelPaid').text(TotalPaid);


            $('#tablePeriodPayroll tbody tr').on('click', function () {
                $('.bs-showPayrollData-modal-lg').modal('show');
                Payroll_Slip_Employee_Data_Qry(this.getAttribute('name'));
            });

            $("#PayrollSlipLoad").addClass("d-none");
        }
    }
    

    
}

function Payroll_Slip_Employee_Data_Qry(Argus) {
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

    argu = Argus.split('|', 4);

    let YearQID = argu[0];
    let PeriodQID = argu[1];
    let SlipSID = argu[2];
    let EmployeeQID = argu[3];

    var argument = [];
    argument.push(YearQID); //YearQID
    argument.push(PeriodQID); //PeriodQID
    argument.push(SlipSID); //SlipSID
    argument.push(EmployeeQID); //EmployeeQID
    argument.push(''); //SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrS/Payroll_Slip_Employee_Data.asmx/iHrS_Payroll_Slip_Employee_Data_Sp_Qry";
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
                AlertDissmissalText(err, "Danger", "#divEmployeePayroll", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowDetails(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeePayroll", "before");
        return;
    }

    if (rows.iData.length === 0)
        $("#divNoDetailData").removeClass("d-none");
    else
        $("#divNoDetailData").addClass("d-none");

    $('#tbodyPayrollDetail').html('');
    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let DateTime = row["DateTime"];
        let ElementQID_Name = row["ElementQID_Name"];
        let Impact = row["Impact"];
        let Value = row["Value"];
        let Notes = row["Notes"];

        rowdetails += '<tr class="align-content-center">';

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle">' + DateTime + '</td>';

        rowdetails += '<td class="align-middle">' + ElementQID_Name + " (" + Impact + ") "+ '</td>';
        rowdetails += '<td class="align-middle">' + Value + '</td>';
        rowdetails += '<td class="align-middle">' + Notes + '</td>';
        rownumber++;
        rowdetails += '</tr>';

    }
    $('#tbodyPayrollDetail').append(rowdetails);     
}