//QRY ObjectsNew
function ObjectsNew_Qry() {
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
    argument.push('');//CurrencyQID
    argument.push('');//EmployeeQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CategoryQID
    argument.push('');//GroupQID
    
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Qry";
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
                initObjectNewCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function initObjectNewCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectObJECTQIDQry", "after");
        return;
    }

    let Objectoption = '<optgroup id="optgroupObjectoptions" label="Object List">\n';

    if (rows.iData.length === 0) {
        Objectoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ObjectName = row["Name"];
        Objectoption += '<option value="' + iQID + '">' + iUID + ' - ' + ObjectName + '</option>\n';
    }
    Objectoption += '</optgroup>';
    jQuery('#SelectObJECTQIDQry').append(Objectoption);
}

//QRY Objects
function selectedObject() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#SelectObject').val();

    var argument = [];
    if (iQID === '') {
        clearForm();
        return;
    }
    else {
        argument.push(iQID);//iQID   
    }
    argument.push('');//CurrencyQID
    argument.push('');//EmployeeQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CategoryQID
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Qry";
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
                viewObjectData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function viewObjectData(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        let SerialNumber = row["SerialNumber"];
        let ChassisNumber = row["ChassisNumber"];
        let Value = row["Value"];
        let DepartmentQID_Name = row["DepartmentQID_Name"];
        let LocationQID_Name = row["LocationQID_Name"];
        let EmployeeQID_Name = row["EmployeeQID_Name"];
        let BuyDate = row["BuyDate"];
        let EmployeeQID = row["EmployeeQID"];
        let LocationQID = row["LocationQID"];
        let DepartmentQID = row["DepartmentQID"];

        $('#Description').val(Description);
        $('#SerialNumber').val(SerialNumber);
        $('#ChassisNumber').val(ChassisNumber);
        $('#inputValue').val(Value);
        $('#DepartmentQID').val(DepartmentQID_Name);
        $('#LocationQID').val(LocationQID_Name);
        $('#EmployeeQID').val(EmployeeQID_Name);
        $('#inputStartDateTime').val(BuyDate);
        $('#inputhiddenEmployeeQID').val(EmployeeQID);
        $('#inputhiddenLocationQID').val(LocationQID);
        $('#inputhiddenDepartmentQID').val(DepartmentQID);
    }
}

//Employee Qry
function Employees_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#SelectEmployeeQID").removeClass(["d-none"]);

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
                $("#SelectEmployeeQID").addClass(["d-none"]);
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
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + EmployeeName + '</option>\n';
    }
    jQuery('#SelectEmployeeQID').append(Employeeoption);
}

//Location QRY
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

//Department QID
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

//SelectCategoryQID
function Categories_Qry() {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_Qry";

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
                initCategoriesCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClasses", "before");
            }
        });
}
function initCategoriesCommands(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectcategoriesQID", "after");
        return;
    }

    let categoriesoption = '<optgroup id="optCategoriesoptions" label="Categories List">\n';

    if (rows.iData.length === 0) {
        categoriesoption += '<option value=""> No Data To Provide</option>\n';
        categoriesoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let categoriesName = row["Name"];
        categoriesoption += '<option value="' + iQID + '">' + categoriesName + '</option>\n';
    }
    jQuery('#SelectCategoryQID').append(categoriesoption);
}

//Qry
function Groups_Qry() {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Groups.asmx/iHrO_Object_Groups_Qry";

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
                initGroupsCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClasses", "before");
            }
        });

}
function initGroupsCommands(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGroupsQID", "after");
        return;
    }

    let Groupsoption = '<optgroup id="optgroupoptions" label="Group List">\n';

    if (rows.iData.length === 0) {
        Groupsoption += '<option value=""> No Data To Provide</option>\n';
        Groupsoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let GroupsName = row["Name"];
        Groupsoption += '<option value="' + iQID + '">' + GroupsName + '</option>\n';
    }
    jQuery('#SelectGroupQID').append(Groupsoption);
}


//FromEmployee Qry
function Employees_Qry_Filter() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#FromSelectEmployeeQIDQry").removeClass(["d-none"]);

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
                initEmployeeCommandsFiter(response.d);
                $("#FromSelectEmployeeQIDQry").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}

function initEmployeeCommandsFiter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FromSelectEmployeeQIDQry", "after");
        return;
    }

    let Employeeoption = '<optgroup id="FromoptEmployeeoptions" label="From Employee List">\n';

    if (rows.iData.length === 0) {
        Employeeoption += '<option value=""> No Data To Provide</option>\n';
        Employeeoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + EmployeeName + '</option>\n';
    }
    jQuery('#FromSelectEmployeeQIDQry').append(Employeeoption);
}

//To Employee Qry
function Employees_Qry_Filter_To() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ToSelectEmployeeQIDQry").removeClass(["d-none"]);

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
                initToEmployeeCommandsFiter(response.d);
                $("#ToSelectEmployeeQIDQry").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployees", "before");
            }
        });


}

function initToEmployeeCommandsFiter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#ToSelectEmployeeQIDQry", "after");
        return;
    }

    let Employeeoption = '<optgroup id="TooptEmployeeoptions" label="To Employee List">\n';

    if (rows.iData.length === 0) {
        Employeeoption += '<option value=""> No Data To Provide</option>\n';
        Employeeoption += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + EmployeeName + '</option>\n';
    }
    jQuery('#ToSelectEmployeeQIDQry').append(Employeeoption);
}


