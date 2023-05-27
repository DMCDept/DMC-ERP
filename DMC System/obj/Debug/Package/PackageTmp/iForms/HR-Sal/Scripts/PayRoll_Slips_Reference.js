jQuery(window).ready(
    function () {
        InitPayRollRef();
    }
);

//Data QRY
function PayRoll_Slips_Reference_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#PayRollSlipsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let SelectEmployeeQID = $("#SelectEmployeeQID").val();
    let SelectYearQID = $("#SelectYearQID").val();
    let SelectPeriodQID = $("#SelectPeriodQID").val();
    var argument = [];
    argument.push(SelectYearQID);//YearQID 
    argument.push(SelectPeriodQID);//PeriodQID 
    argument.push('');//SlipSID 
    argument.push(SelectEmployeeQID);//EmployeeQID 
    argument.push('');//SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By SID');//Order
    argument.push('');//iAccountQID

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
                PayRoll_Slips_Reference_Results(response.d);
                Show_PayRoll_Slips_Reference(response.d);
                $("#PayRollSlipsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPayRollSlipsRef", "before");
            }
        });


}
function PayRoll_Slips_Reference_Results(result) {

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
        AlertDissmissalText(msg, cls, "#divPayRollSlipsRef", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function Show_PayRoll_Slips_Reference(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyPayRollSlips').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPayRollSlipsRef", "before");
        return;
    }


    let rownumber = 1;


    let rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let Origin = row["Origin"];
        let Elements_Name = row["ElementQID_Name"];
        let DateTime = row["DateTime"];
        let Value = row["Value"];
        let Impact = row["Impact"];
        let YearQID = row["YearQID"];
        let PeriodQID = row["PeriodQID"];
        let SlipSID = row["SlipSID"];
        let EmployeeQID = row["EmployeeQID"];
        let SID = row["SID"];

        rowdetails += '<tr class="align-content-center" id="' + EmployeeQID_iUID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID_iUID + '-Elements_NameField">' + Elements_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID_iUID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID_iUID + '-EmpactField">' + Impact + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID_iUID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td>';
        //table row Controls
        if (Origin === 'P') {

            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + YearQID + ',' + PeriodQID + ',' + SlipSID + ',' + EmployeeQID + ',' + SID + '" onclick="Ref_Delete(this.name)" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        }
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPayRollSlips').append(rowdetails);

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

    let optgroupYears = '<option value="">Select Years</option>\n';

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

    jQuery('#SelectYearQID').empty().append(optgroupYears);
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

//Employee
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


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployees", "before");
        return;
    }


    let Employeesoption = '';

    if (rows.iData.length === 0) {
       Employeesoption += '<option value=""> No Data To Provide</option>\n';
        Employeesoption += '</optgroup>';
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID_Name = row["ContactQID_Name"];

        Employeesoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
      

    }

    $('#SelectEmployeeQID').append(Employeesoption);

}

//PayRoll Slips Employee QRY
function PayRoll_Slips_Employee_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Payroll_Slip_EmployeesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let SelectEmployeeQID = $("#SelectEmployeeQID").val();
    let SelectYearQID = $("#SelectYearQID").val();
    let SelectPeriodQID = $("#SelectPeriodQID").val();
    var argument = [];
    argument.push(SelectYearQID);//YearQID 
    argument.push(SelectPeriodQID);//PeriodQID 
    argument.push('');//SID
    argument.push(SelectEmployeeQID);//EmployeeQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Payroll_Slip_Employees.asmx/Sal_Payroll_Slip_Employees_Qry";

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
                Show_PayRoll_Slips_Employees(response.d);
                $("#Payroll_Slip_EmployeesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPayRollSlipsRef", "before");
            }
        });


}
function Show_PayRoll_Slips_Employees(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyPayroll_Slip_Employees').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPayRollSlipsRef", "before");
        return;
    }


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];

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
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let Employee_Name = row["Employee_Name"];

        rowdetails += '<tr class="align-content-center" id="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-EmployeeQID_iUIDField">' + EmployeeQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-Employee_NameDField">' + Employee_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-EarningField">' + Earning + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-DeductionField">' + Deduction + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + ',' + EmployeeQID + '-NetValueField">' + NetValue + '</td>';
        rowdetails += '<td>';


        rowdetails += '<button class="btn btn-secondary btn-sm waves-effect waves-light btn-circle m-2" name = "' + GrossValue + '|' + LocalGrossValue + '|' + Earning + '|' + LocalEarning + '|' + Deduction  + '|' + LocalDeduction + '|' + Positive + '|' + LocalPositive + '|' +  Negative + '|' +  LocalNegative + '|' + NetValue + '|' +  LocalNetValue + '|' + Paid + '|' + LocalPaid + '|' + Neither + '|' + EmployeeQID_iUID + '|' + Employee_Name + '" onclick="ShowData(this.name);" data-toggle="modal" data-target="#moreData" data-whatever="@mdo" type="button"><i class="fa fa-list"></i></button>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPayroll_Slip_Employees').append(rowdetails);

}

//Slips QRY
function PayRoll_Slips_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#PayPayroll_SlipsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let SelectYearQID = $("#SelectYearQID").val();
    let SelectPeriodQID = $("#SelectPeriodQID").val();
    var argument = [];
    argument.push(SelectYearQID);//YearQID 
    argument.push(SelectPeriodQID);//PeriodQID 
    argument.push('');//SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Payroll_Slips.asmx/iHrS_Payroll_Slipss_Sp_Qry";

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
                Show_PayRoll_Slips(response.d);
                $("#PayPayroll_SlipsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPayRollSlipsRef", "before");
            }
        });


}
function Show_PayRoll_Slips(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyPayroll_Slips').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPayRollSlipsRef", "before");
        return;
    }


    let rownumber = 1;


    let rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];

        let YearQID = row["YearQID"];
        let PeriodQID = row["PeriodQID"];
        let SID = row["SID"];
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



        rowdetails += '<tr class="align-content-center" id="' + YearQID + ',' + PeriodQID + ',' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-EarningField">' + Earning + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-DeductionField">' + Deduction + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-PositiveField">' + Positive + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-NegativeField">' + Negative + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-NetValueField">' + NetValue + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + ',' + PeriodQID + ',' + SID + '-NeitherField">' + Neither + '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPayroll_Slips').append(rowdetails);

}

//Delete 
function Ref_Delete(name) {
    let Deleted = name;
    jQuery('#inputhiddenDelete').val(Deleted);
}
function DeletePopup() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    let name = jQuery('#inputhiddenDelete').val();
    let splitname = name.split(',');

    let YearQID = splitname[0];
    let PeriodQID = splitname[1];
    let SlipSID = splitname[2];
    let EmployeeQID = splitname[3];
    let SID = splitname[4];


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(YearQID);//YearQID  
    argument.push(PeriodQID);//PeriodQID
    argument.push(SlipSID);//SlipSID
    argument.push(EmployeeQID);//EmployeeQID  
    argument.push(SID);//SID

    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HR-Sal/Payroll_Slip_Employee_Data.asmx/Sal_Payroll_Slip_Employee_Data_del";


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
                AlertDissmissalText(err, "Danger", "#divPayRollSlipsRef", "before");
            }
        });

}

//ShowData
function ShowData(name) {
    let namesplit = name.split('|');

    let GrossValue = namesplit[0];
    let LocalGrossValue = namesplit[1];
    let Earning = namesplit[2];
    let LocalEarning = namesplit[3];
    let Deduction = namesplit[4];
    let LocalDeduction = namesplit[5];
    let Positive = namesplit[6];
    let LocalPositive = namesplit[7];
    let Negative = namesplit[8];
    let LocalNegative = namesplit[9];
    let NetValue = namesplit[10];
    let LocalNetValue = namesplit[11];
    let Paid = namesplit[12];
    let LocalPaid = namesplit[13];
    let Neither = namesplit[14];
    let EmployeeQID_iUID = namesplit[15];
    let Employee_Name = namesplit[16];

    $("#EmployeeQID").val(Employee_Name);
    $("#GrossValue").val(GrossValue);
    $("#Earning").val(Earning);
    $("#Deduction").val(Deduction);
    $("#Positive").val(Positive);
    $("#Negative").val(Negative);
    $("#NetValue").val(NetValue);
    $("#Paid").val(Paid);
    $("#Neither").val(Neither);
}
//init
function InitPayRollRef() {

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