jQuery(window).ready(
    function () {
        Init_Payroll_Slips();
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


        rowdetails += '<div class="col-md-6">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '"> </input>'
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

function Apply() {

    jQuery('#checkBox_list input:checked').each(
        function () {

            let EmployeeQID = $(this).attr('id');
            let YearQID = jQuery('#SelectYearQID').val();
            let PeriodQID = jQuery('#SelectPeriodQID').val();
            let inputDate = jQuery('#inputDate').val();
            let ElemnetQID = $('#inputhiddenElemnetQID').val();
            let Value = $('#inputValue').val();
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
            argument.push(1);//SlipSID,
            argument.push(EmployeeQID);//EmployeeQID
            argument.push('');//SID,
            argument.push(inputDate);//DateTimes,
            argument.push(ElemnetQID);//ElementQID,
            argument.push('N');//Impact,
            argument.push('');//CurrencyQID,
            argument.push('');//Exchange,
            argument.push(1);//ExchangeValue,
            argument.push(Value);//Value,
            argument.push(0);//LocalValue,
            argument.push('');//Notes,

            var data = { Credential: arr, Data: argument };
            var datastr = JSON.stringify(data);
            var srv = "/iServices/Core/HR-sal/Payroll_Slip_Employee_Data.asmx/Sal_Payroll_Slip_Employee_Data_Ins";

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
//init
function Init_Payroll_Slips() {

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
                SelectElementsCommands();
                Employees_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}