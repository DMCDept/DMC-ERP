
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
        let inputhiddeniCurrentYearPeriod = $('#inputhiddeniCurrentYearPeriod');
        let CurrentPeriod = $('#inputhiddeniCurrentYearPeriod').val();

        if (employee === '' || employee === undefined || employee === 'undefined') {
            $('#inputhiddenEmployee').val(iQID);
            Employee_Elements_Presently_Sp_Qry(iQID);
        }
    }
}

function Employee_Elements_Presently_Sp_Qry(EmployeeQID) {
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
    argument.push(EmployeeQID); //EmployeeQID
    argument.push(''); //ElementQID
    argument.push(''); //CurrencyQID
    argument.push(''); //elemDate
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrS/Employee_Elements.asmx/iHrS_Employee_Elements_Presently_Sp_Qry";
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
                Get_Elements(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeElements", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Get_Elements(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeElements", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#divNoData').removeClass('d-none');
        $('#EmployeeElementsLoad').addClass('d-none');
        $('#divElements').addClass('d-none');

    }
    else {
        $('#divNoData').addClass('d-none');
        $('#EmployeeElementsLoad').removeClass('d-none');
        $('#divElements').removeClass('d-none');
    }

    var rownumber = 1;

    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        let EmployeeQID = row["EmployeeQID"];
        let ElementQID = row["ElementQID"];
        let ElementQID_Name = row["ElementQID_Name"];
        let Value = row["Value"];
        let ElementQID_Impact = row["ElementQID_Impact"];

        rowdetails += '<tr class="align-content-center">';

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle">' + ElementQID_Name + ' (' + ElementQID_Impact + ')' + '</td>';

        rowdetails += '<td class="text-center">' + Value + '</td>';
        rowdetails += '<td class="align-middle text-center">' + '<button class="btn btn-sm btn-info" name="' + EmployeeQID + '|' + ElementQID + '|' + ElementQID_Name + '|' + Value + '|' + ElementQID_Impact + '"  type="button" onclick="ViewElementHistory(this.name)">';
        rowdetails += 'View History </button >' + '</td>';
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyElements_Presently').append(rowdetails);     
    $('#EmployeeElementsLoad').addClass('d-none');
    $('#lblSelectElm').removeClass('d-none');
}

function ViewElementHistory(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let Argus = Argu.split('|', 5);
    let EmployeeQID = Argus[0];
    let ElementQID = Argus[1];
    let ElementQID_Name = Argus[2];
    let Value = Argus[3];
    let ElementQID_Impact = Argus[4];

    parentLbl(ElementQID_Name, Value, ElementQID_Impact);

    var argument = [];
    argument.push(EmployeeQID); //EmployeeQID
    argument.push(ElementQID); //ElementQID
    argument.push(''); //CurrencyQID
    argument.push(''); //elemDate
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrS/Employee_Elements.asmx/iHrS_Employee_Elements_Sp_Qry";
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
                GetHistory(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeElements", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function GetHistory(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeElements", "before");
        return;
    }
    $('#lblSelectElm').addClass('d-none');

    if (rows.iData.length === 0) {
        $('#divNoDetailData').removeClass('d-none');
        $('#divElementsHistory').addClass('d-none');
        $('#ElementsHistoryLoad').addClass('d-none');

    }
    else {
        $('#divNoDetailData').addClass('d-none');
        $('#divElementsHistory').removeClass('d-none');
        $('#ElementsHistoryLoad').removeClass('d-none');
        $('#tbodyElements').html('');
    }
    var rownumber = 1;

    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        let StartDate = row["StartDate"];
        let EndDate = row["EndDate"];
        let ElementQID_Impact = row["ElementQID_Impact"];
        let Value = row["Value"];
        let Balance = row["Balance"];
        let Notes = row["Notes"];
        let Stopped = row["Stopped"];
        let Canceled = row["Canceled"];

        if (Stopped === "false" || Stopped === "False" || Stopped === false ||
            Canceled === "false" || Canceled === "False" || Canceled === false) {
            Stopped = "No";
            Canceled = "No";
        }
        else if (Stopped === "true" || Stopped === "True" || Stopped === true ||
            Stopped === "true" || Stopped === "True" || Stopped === true) {
            Stopped = "Yes";
            Canceled = "Yes";
        }
        rowdetails += '<tr class="align-content-center">';

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="text-center">' + StartDate + '</td>';
        rowdetails += '<td class="text-center">' + EndDate + '</td>';
        rowdetails += '<td class="text-center">' + '(' + ElementQID_Impact + ')' + '</td>';
        rowdetails += '<td class="text-center">' + Value + '</td>';
        rowdetails += '<td class="text-center">' + Balance + '</td>';
        rowdetails += '<td class="text-center">' + Stopped + '</td>';
        rowdetails += '<td class="text-center">' + Canceled + '</td>';
        rowdetails += '<td class="text-center">' + Notes + '</td>';
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyElements').append(rowdetails);     
    $('#ElementsHistoryLoad').addClass('d-none');

}

function parentLbl(ElementQID_Name, Value, ElementQID_Impact) {
    $('#lblParentElement').text(ElementQID_Name + ' (' + ElementQID_Impact + ') = ' + Value );
}