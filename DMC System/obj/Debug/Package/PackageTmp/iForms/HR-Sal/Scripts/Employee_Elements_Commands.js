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
        rowdetails += '<input type="checkbox" class="custom-control-input" name="' + iQID + '" id="' + iQID + '" onchange="Employee_Elements_History(this.name);  Employee_Elements_Presently(this.name);"> </input>'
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

//Elements
function SelectElementsCommands() {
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
    argument.push('');//CurrencyQID
    argument.push('');//PayrollQID
    argument.push('');//Top
    let where = 'Active = 1 and Employee = 1';
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                initYearElementsCommands(response.d);
                jQuery('#loadElementsQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearElementsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let Elementoption = '';

    if (rows.iData.length === 0) {
        Elementoption += '<option value=""> No Data To Provide</option>\n';
        Elementoption += '</optgroup>';
    }
    Elementoption += '<option value="">Select Elements</option>\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let value = row["Value"];
        let Fixed = row["Fixed"];
        let Overwrite = row["Overwrite"];

        //, ' + Name + ', ' + value + ' ,' + Fixed + ',' + Overwrite + '
        Elementoption += '<option value="' + iQID + ',' + value + ',' + Fixed + ',' + Overwrite + '">' + Name + '</option>\n';
    }
    jQuery('#SelectElementsQID').empty().append(Elementoption);
}

function selectElement() {
    let ElementsQID = jQuery('#SelectElementsQID').val();
    let split = ElementsQID.split(",")
    let ElementQID = split[0];
    let value = split[1];
    let Fixed = split[2];
    let Overwrite = split[3];

    if (Fixed == "True") {
        jQuery('#inputValue').prop("disabled", false);
    }
    else if (Fixed == "False") {
        jQuery('#inputValue').prop("disabled",true);
    }

    if (Overwrite == "True") {
        jQuery('#inputValue').val(value);
    }
    jQuery('#inputhiddenElemnetQID').val(ElementQID);
}
//Stoped
function stopped(name) {
    let result = name;
    let resultSplit = result.split(",");
    let EmployeeQID = resultSplit[0];
    let ElementQID = resultSplit[1];
    let SID = resultSplit[2];
    let CurrencyQID = resultSplit[3];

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
    argument.push(ElementQID);//ElementQID
    argument.push(SID);//SID
    argument.push(CurrencyQID);//CurrencyQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Employee_Elements.asmx/Sal_Employee_Elements_Stopped";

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
                Update_Stopped_Field(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function Update_Stopped_Field(result){
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Elements", "before");
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let SID = row["SID"];
        let EmployeeQID = row["EmployeeQID"];
        let ElementQID = row["ElementQID"];
        $('#' + EmployeeQID + '-' + ElementQID + '-' + SID + 'StoppedField').replaceWith('Done');
    }

}
//canceled
function canceled(name) {
    let result = name;
    let resultSplit = result.split(",");
    let EmployeeQID = resultSplit[0];
    let ElementQID = resultSplit[1];
    let SID = resultSplit[2];
    let CurrencyQID = resultSplit[3];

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
    argument.push(ElementQID);//ElementQID
    argument.push(SID);//SID
    argument.push(CurrencyQID);//CurrencyQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Employee_Elements.asmx/Sal_Employee_Elements_Canceled";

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
                Update_Canceled_Field(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function Update_Canceled_Field(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Elements", "before");
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let SID = row["SID"];
        let EmployeeQID = row["EmployeeQID"];
        let ElementQID = row["ElementQID"];
        $('#' + EmployeeQID + '-' + ElementQID + '-' + SID + 'CanceledField').replaceWith("Done");
    }
    
}
//date 
function DateControl() {
    let today = new Date();
    let dd = String(today.getDate()).padStart(2, '0');
    let mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    let yyyy = today.getFullYear();
    let yy = today.getFullYear() + 100
    today = yyyy + '/' + mm + '/' + dd;
    $('#StartDate').val(today);
    
    let enddate = yy + '/' + mm + '/' + dd;
    $('#EndDate').val(enddate);
}