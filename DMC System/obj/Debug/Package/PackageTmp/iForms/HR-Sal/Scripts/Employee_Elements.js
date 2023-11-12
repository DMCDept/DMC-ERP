jQuery(window).ready(
    function () {
        Init_Employee_Elements();
    }
);

function Apply() {

    jQuery('#checkBox_list input:checked').each(
        function () {

            let EmployeeQID = $(this).attr('id');
            let ElemnetQID = $('#inputhiddenElemnetQID').val();
            let Value = $('#inputValue').val();
            let StartDate = $('#StartDate').val();
            let EndDate = $('#EndDate').val();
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
            argument.push(ElemnetQID);//ElementQID,
            argument.push('');//SID,
            argument.push(StartDate);//StartDate,
            argument.push(EndDate);//EndDate,
            argument.push('');//Formula,
            argument.push('');//CurrencyQID,
            argument.push(Value);//Value,
            argument.push(0);//LocalValue,
            argument.push(0);//Balance,
            argument.push(0);//LocalBalance,
            argument.push(false);//Stopped,
            argument.push(false);//Canceled,
            argument.push('');//Notes,

            var data = { Credential: arr, Data: argument };
            var datastr = JSON.stringify(data);
            var srv = "/iServices/Core/HR-sal/Employee_Elements.asmx/Sal_Employee_Elements_Ins";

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
                        Employee_Elements_Presently(EmployeeQID);
                        Employee_Elements_History(EmployeeQID);
                    },
                    error: function (response, status, err) {
                        AlertDissmissalText(err, "Danger", "#divEmployees", "before");
                    }
                });


        });

}

//Sal_Employee_Elements_Presently_Sp_Qry
function Employee_Elements_Presently(EmployeeQID) {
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

    argument.push(EmployeeQID);//EmployeeQID
    argument.push('');//ElementsQID
    argument.push('');//CurrencyQID
    argument.push('');//Date
    argument.push('');//Top

    let where = '';
    if ($("#Stopped").is(':checked')) {
        where += '[Stopped] = 1';
    }
    else {
        where += '[Stopped] = 0';
    }

    if ($("#cancelled").is(':checked')) {
        where += ' and [Canceled] = 1';
    }
    else {
        where += ' and [Canceled] = 0';
    }
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Employee_Elements.asmx/Sal_Employee_Elements_Presently_Sp_Qry";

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
                Show_Employee_Elements_Presently(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function Show_Employee_Elements_Presently(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCurrent').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Elements", "before");
        return;
    }
    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let EmployeeQID = row["EmployeeQID"];
        let ElementQID = row["ElementQID"];
        let ElementQID_Name = row["ElementQID_Name"];
        let Value = row["Value"];
        let Stopped = row["Stopped"];
        let Canceled = row["Canceled"];
        let CurrencyQID = row["CurrencyQID"];
       
        rowdetails += '<tr class="align-content-center" id="' + EmployeeQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + 'PresentlyEndDateField">' + ElementQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + 'PresentlyValueField">' + Value + '</td>';

        

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCurrent').append(rowdetails);

}

//Sal_Employee_Elements_History
function Employee_Elements_History(EmployeeQID) {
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

    argument.push(EmployeeQID);//EmployeeQID
    argument.push('');//ElementsQID
    argument.push('');//SID
    argument.push('');//CurrencyQID
    argument.push('');//Date
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Employee_Elements.asmx/Sal_Employee_Elements_Qry";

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
                Show_Employee_Elements_History(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function Show_Employee_Elements_History(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyHistory').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Elements", "before");
        return;
    }
    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let SID = row["SID"];
        let EmployeeQID = row["EmployeeQID"];
        let ElementQID = row["ElementQID"];
        let ElementQID_Name = row["ElementQID_Name"]
        let StartDate = row["StartDate"];
        let EndDate = row["EndDate"];
        let Value = row["Value"];
        let Stopped = row["Stopped"];
        let Canceled = row["Canceled"];
        let CurrencyQID = row["CurrencyQID"];

        rowdetails += '<tr class="align-content-center" id="' + EmployeeQID + '-' + ElementQID+ '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'FormulaField">' + ElementQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'StartDateField">' + StartDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'EndDateField">' + EndDate + '</td>';


        if (Stopped == "True") {
            rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'StoppedField">Stopped</td>';
        }
        else {
            rowdetails += '<td>';
            rowdetails += '<button type = "button" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'StoppedField" name = "' + EmployeeQID + ',' + ElementQID + ',' + SID + ',' + CurrencyQID + '" onclick = "stopped(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" style = "width:40%;border-radius:5px" > <i class="ti-trash"></i></button>';
            rowdetails += '</td>';
        }

        if (Canceled == "True") {
            rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'CanceledField">Canceled</td>';
        }
        else {
            rowdetails += '<td>';
            rowdetails += '<button type = "button" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'CanceledField" name = "' + EmployeeQID + ',' + ElementQID + ',' + SID + ',' + CurrencyQID + '" onclick = "canceled(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" style = "width:40%;border-radius:5px" > <i class="ti-trash"></i></button>';
            rowdetails += '</td>';
        }

        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-' + ElementQID + '-' + SID + 'ValueField">' + Value + '</td>';
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyHistory').append(rowdetails);

}
//init
function Init_Employee_Elements() {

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
                SelectElementsCommands();
                DateControl();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}