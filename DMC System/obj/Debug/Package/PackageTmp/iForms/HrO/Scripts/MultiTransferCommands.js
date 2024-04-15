//from Employee Qry 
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
                initEmployeeCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}
function initEmployeeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let Employeeoption = '<optgroup id="optEmployeeoptions" label="Employee List">\n';

    if (rows.iData.length === 0) {
        Employeeoption += '<option value=""> No Data To Provide</option>\n';
        Employeeoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + iUID + '-' + EmployeeName + '</option>\n';
    }
    jQuery('#SelectEmployeeQID').append(Employeeoption);
}

//from Location QRY
function Locations_Qry() {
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
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                initlocationCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });
}
function initlocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectlocationQID", "after");
        return;
    }

    let locationoption = '<optgroup id="optLocationoptions" label="Location List">\n';

    if (rows.iData.length === 0) {
        locationoption += '<option value=""> No Data To Provide</option>\n';
        locationoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let locationName = row["Name"];
        locationoption += '<option value="' + iQID + '">' + locationName + '</option>\n';
    }


    jQuery('#SelectLocationQID').append(locationoption);
}

//from Department QID
function Departments_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#DepartmentsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//DepartmentQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Qry";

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
                initDepartmentCommands(response.d);
                $("#DepartmentsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });


}
function initDepartmentCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDepartmentQID", "after");
        return;
    }

    let Departmentoption = '<optgroup id="optDepartmentoptions" label="Department List">\n';

    if (rows.iData.length === 0) {
        Departmentoption += '<option value=""> No Data To Provide</option>\n';
        Departmentoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let DepartmentName = row["Name"];
        Departmentoption += '<option value="' + iQID + '">' + DepartmentName + '</option>\n';
    }
    jQuery('#SelectDepartmentQID').append(Departmentoption);
}

//to Location QRY
function to_Locations_Qry() {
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
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                initTOlocationCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });
}
function initTOlocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectlocationQID", "after");
        return;
    }

    let locationoption = '<optgroup id="optLocationoptions" label="Location List">\n';

    if (rows.iData.length === 0) {
        locationoption += '<option value=""> No Data To Provide</option>\n';
        locationoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let locationName = row["Name"];
        locationoption += '<option value="' + iQID + '">' + locationName + '</option>\n';
    }


    jQuery('#SelectToLocationQID').append(locationoption);
}

//to Department QID
function to_Departments_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#DepartmentsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//DepartmentQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Qry";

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
                initToDepartmentCommands(response.d);
                $("#DepartmentsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });


}
function initToDepartmentCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDepartmentQID", "after");
        return;
    }

    let Departmentoption = '<optgroup id="optDepartmentoptions" label="Department List">\n';

    if (rows.iData.length === 0) {
        Departmentoption += '<option value=""> No Data To Provide</option>\n';
        Departmentoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let DepartmentName = row["Name"];
        Departmentoption += '<option value="' + iQID + '">' + DepartmentName + '</option>\n';
    }
    jQuery('#SelectToDepartmentQID').append(Departmentoption);
}

//to Employee
function to_Employees_Qry() {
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
    let LocationQID = $('#SelectLocationQID').val();
    argument.push(LocationQID);//LocationQID
    let DepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID
    argument.push('');//CurrencyQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('ISNULL([Working], 1) = 1');//Where

    let SearchEmployee = $('#inputSearchEmployee').val();
    argument.push(SearchEmployee);//SearchKey,
    argument.push('');//OrderByExpression,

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
                initToEmployeeCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });

}
function initToEmployeeCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#Employee_checkBox_list').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmp_vocation", "before");
        return;
    }


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let EmployeeBuID = row["iQID"];
        let iUID = row["iUID"];
        let FullName = row["ContactQID_Name"];

        // 
        rowdetails += '<div class="col-md-12">'
        rowdetails += '<div class="custom-control custom-checkbox">'
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + EmployeeBuID.trim() + '"> </input>'
        rowdetails += '<label class="custom-control-label" for="' + EmployeeBuID.trim() + '">' + iUID + ' - ' + FullName + '</label>'
        rowdetails += '</div>'
        rowdetails += '</div >'


    }

    $('#Employee_checkBox_list').append(rowdetails);

}