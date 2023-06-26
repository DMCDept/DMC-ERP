
jQuery(window).ready(
    function () {
        Init_Employee_Activity_Calc();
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
                rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '"> </input>'
                rowdetails += '<label class="custom-control-label" for="' + iQID +'">' + iUID + ' - ' + ContactQID_Name + '</label>'
            rowdetails += '</div>'
        rowdetails += '</div>'
    }

    $('#checkBox_list').append(rowdetails);

}

//calculate
//used when click on calc botton
function calc() {

jQuery('#checkBox_list input:checked').each(
    function () {

        var EmployeeQID = $(this).attr('id');
        var YearQID = jQuery('#SelectYearQID').val();
        var PeriodQID = jQuery('#SelectPeriodQID').val();
        var FromDate = jQuery('#inputPersonalFromDate').val();
        var ToDate = jQuery('#inputPersonalToDate').val();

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
        argument.push(EmployeeQID);//EmployeeQID
        argument.push(YearQID);//YearQID
        argument.push(PeriodQID);//PeriodQID
        argument.push(FromDate);//FromDate
        argument.push(ToDate);//ToDate
            
        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/HrE/HR/Att/Employee_Activities.asmx/Employee_Activities_Sp_Calc_Period";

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
                    var message = JSON.parse(response.d);

                    $("#" + EmployeeQID + "").prop("checked", false);
                    let html = '';
                    html += '<div class="col-md-12">';
                    html += '<div class="alert alert-info alert-rounded" id="p-' + EmployeeQID + '">';
                    html += message.iMessage;
                    html += '</div >';
                    html += '</div >';
                    if (message.iMessage !== '' &&
                        message.iMessage !== undefined &&
                        message.iMessage !== null &&
                        message.iMessage !== 'undefined') {
                        jQuery('#divCalculateMessages').append(html);
                    }
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err, "Danger", "#divEmployees", "before");
                }
            });


    });
    
}
// select box
//Year
function SelectYearCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Year = jQuery('#SelectYearQID').val();

    if (Year !== 'Load') {
        return;
    }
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
                AlertDissmissalText(err, "Danger", "#SelectYearQID", "after");
            }
        });
}
function initYearCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectYearQID", "after");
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

    jQuery('#SelectYearQID').empty().append(optgroupYears);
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

//Year Period
function SelectPeriodCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Period = jQuery('#SelectPeriodQID').val();

    if (Period !== 'Load') {
        return;
    }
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
                AlertDissmissalText(err, "Danger", "#SelectPeriodQID", "after");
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

    let SelectCurrentMonth = '';
    
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PeriodName = row["Name"];
        let SalaryFromDate = row["SalaryFromDate"];
        let SalaryToDate = row["SalaryToDate"];

        YearPeriodoption += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
        if (currentMonth === String(PeriodName).toLowerCase()) {
            SelectCurrentMonth = iQID;
            jQuery('#inputPersonalFromDate').val(SalaryFromDate);
            jQuery('#inputPersonalToDate').val(SalaryToDate);
        }
    }
    jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);

    jQuery('#SelectPeriodQID').val(SelectCurrentMonth);
    $("#SelectPeriodQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

//init
function Init_Employee_Activity_Calc() {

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}