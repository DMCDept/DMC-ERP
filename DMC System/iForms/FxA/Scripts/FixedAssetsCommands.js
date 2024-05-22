

function SelectCurrencyQIDCommands() {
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
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";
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
                initCurrencyCommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });

}
function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectObJECTQIDQry", "after");
        return;
    }

    let Currencyoption = '<optgroup id="optgroupCurrencyoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        Currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactName = row["Name"];
        Currencyoption += '<option value="' + iQID + '">' + ContactName + '</option>\n';
    }
    Currencyoption += '</optgroup>';
    jQuery('#SelectCurrency').append(Currencyoption);
}


function SelectEmployeeQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Employee = jQuery('#SelectEmployeeQID').val();

    //if (Employee !== 'Load') {
    //    return;
    //}

    var cred;
    jQuery('#loadEmployeeQID').removeClass(["d-none"]);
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
    argument.push('Order By [iUID] ASC');//Order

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
                jQuery('#loadEmployeeQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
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

    jQuery('#optgroupEmployeeoptions').remove();

    let Employeeoption = '<optgroup id="optgroupEmployeeoptions" label="Employee List">\n';

    if (rows.iData.length === 0) {
        Employeeoption += '<option value=""> No Data To Provide</option>\n';
    }


    //let Employeeoption = '';

    //if (rows.iData.length === 0) {
    //    Employeeoption += '<option value=""> No Data To Provide</option>\n';
    //    optgroupYears += '</optgroup>';
    //}

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + EmployeeName + '</option>\n';
    }
    Employeeoption += '</optgroup>';
    jQuery('#SelectEmployee').empty().append(Employeeoption);
}


function selectLocationCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let location = jQuery('#SelectLocation').val();

    //if (location !== 'Load') {
    //    return;
    //}

    //jQuery('#loadlocationoption').remove();
    $("#loadLocation").removeClass(["d-none"]);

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
    argument.push('Order By Name ASC');//Order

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
                initLocationCommands(response.d);
                //jQuery('#loadLocation').addClass('d-none');
                jQuery('#loadLocation').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectLocation", "after");
            }
        });


}
function initLocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectLocation", "before");
        return;
    }


    jQuery('#optgrouplocationoptions').remove();

    let locationoption = '<optgroup id="optgrouplocationoptions" label="Location List">\n';

    if (rows.iData.length === 0) {
        locationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let LocationQID_Name = row["Name"];
        locationoption += '<option value="' + iQID + '">' + LocationQID_Name + '</option>\n';
    }
    locationoption += '</optgroup>';
    jQuery('#SelectLocation').append(locationoption);

}


function selectDepartmentCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let department = jQuery('#SelectDepartment').val();

    //if (department !== 'Load') {
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ManagerQID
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
                $("#loadDepartment").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDepartment", "after");
            }
        });


}
function initDepartmentCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDepartment", "after");
        return;
    }

    let departmentoption = '<optgroup id="optgroupdepartmentoptions" label="Department List">\n';

    if (rows.iData.length === 0) {
        departmentoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let DepartmentName = row["Name"];
        departmentoption += '<option value="' + iQID + '">' + DepartmentName + '</option>\n';
    }
    departmentoption += '</optgroup>';
    jQuery('#SelectDepartment').append(departmentoption);
}


function selectCategoryQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Category = jQuery('#SelectCategory').val();

    //if (Category !== 'Load') {
    //    return;
    //}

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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Qry";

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
                initCategoryCommands(response.d);
                $("#loadCategory").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCategory", "after");
            }
        });


}
function initCategoryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCategory", "after");
        return;
    }

    let Categoryoption = '<optgroup id="optgroupCategoryoptions" label="Category List">\n';

    if (rows.iData.length === 0) {
        Categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CategoryName = row["Name"];
        Categoryoption += '<option value="' + iQID + '">' + CategoryName + '</option>\n';
    }
    Categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(Categoryoption);
}


function selectGroupQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Group = jQuery('#SelectGroup').val();

    //if (Group !== 'Load') {
    //    return;
    //}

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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Groups.asmx/iFxA_Fixed_Asset_Groups_Sp_Qry";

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
                initGroupCommands(response.d);
                $("#loadGroup").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGroup", "after");
            }
        });


}
function initGroupCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGroup", "after");
        return;
    }

    let Groupoption = '<optgroup id="optgroupGroupoptions" label="Group List">\n';

    if (rows.iData.length === 0) {
        Groupoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GroupName = row["Name"];
        Groupoption += '<option value="' + iQID + '">' + GroupName + '</option>\n';
    }
    Groupoption += '</optgroup>';
    jQuery('#SelectGroup').append(Groupoption);
}


function selectParentQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Parent = jQuery('#SelectParent').val();

    //if (Parent !== 'Load') {
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//MethodQID
    argument.push('');//CurrencyQID
    argument.push('');//EmployeeQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CategoryQID
    argument.push('');//GroupQID
    argument.push('');//ParentQID
    argument.push('');//DisposedReasonQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Qry";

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
                initParentCommands(response.d);
                $("#loadParent").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectParent", "after");
            }
        });


}
function initParentCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectParent", "after");
        return;
    }

    let Parentoption = '<optgroup id="optgroupParentoptions" label="Parent List">\n';

    if (rows.iData.length === 0) {
        Parentoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ParentName = row["Name"];
        Parentoption += '<option value="' + iQID + '">' + ParentName + '</option>\n';
    }
    Parentoption += '</optgroup>';
    jQuery('#SelectParent').append(Parentoption);
}


function selectMethodQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Method = jQuery('#SelectMethod').val();

    //if (Method !== 'Load') {
    //    return;
    //}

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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Qry";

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
                initMethodCommands(response.d);
                $("#loadMethod").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectMethod", "after");
            }
        });


}
function initMethodCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectMethod", "after");
        return;
    }

    let Methodoption = '<optgroup id="optgroupMethodoptions" label="Method List">\n';

    if (rows.iData.length === 0) {
        Methodoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let MethodName = row["Name"];
        Methodoption += '<option value="' + iQID + '">' + MethodName + '</option>\n';
    }
    Methodoption += '</optgroup>';
    jQuery('#SelectMethod').append(Methodoption);
}


function selectDisposedReasonQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let DisposedReason = jQuery('#SelectDisposedReason').val();

    //if (DisposedReason !== 'Load') {
    //    return;
    //}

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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Disposed_Reasons.asmx/iFxA_Disposed_Reasons_Sp_Qry";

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
                initDisposedReasonCommands(response.d);
                $("#loadDisposedReason").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDisposedReason", "after");
            }
        });


}
function initDisposedReasonCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDisposedReason", "after");
        return;
    }

    let DisposedReasonoption = '<optgroup id="optgroupDisposedReasonoptions" label="DisposedReason List">\n';

    if (rows.iData.length === 0) {
        DisposedReasonoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let DisposedReasonName = row["Name"];
        DisposedReasonoption += '<option value="' + iQID + '">' + DisposedReasonName + '</option>\n';
    }
    DisposedReasonoption += '</optgroup>';
    jQuery('#SelectDisposedReason').append(DisposedReasonoption);
}

