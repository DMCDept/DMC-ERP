jQuery(window).ready(
    function () {
        InitObjectRecords();
    }
);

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

//QRY
function Objects_Qry() {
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

    let EmployeeQID = $('#SelectEmployeeQID').val();
    argument.push(EmployeeQID);//EmployeeQID,
    let LocationQID = $('#SelectLocationQID').val();
    argument.push(LocationQID);//LocationQID,
    let DepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID,
    let CategoryQID = $('#SelectCategoryQID').val();
    argument.push(CategoryQID);//CategoryQID,
    let GroupQID = $('#SelectGroupQID').val();
    argument.push(GroupQID);//GroupQID,

    //let Top = 'Top ' + $('#inputTop').val();
    argument.push('');//Top
    argument.push('');//Where
    //let Keyword = jQuery('#inputSearch').val();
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
                ShowObjects(response.d);


            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divObjects_Grid", "before");
            }
        });

}
function ShowObjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyObjects').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divObjects_Grid", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Location = row["LocationQID_Name"];
        var Employee_Name = row["EmployeeQID_Name"];
        var Description = row["Description"];
        var Asset_Group = row["GroupQID_Name"];
        var Quantity = row["Quantity"];
        let image = row["Image"];
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-LocationField">' + Location + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-Employee_NameField">' + Employee_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-Asset_GroupField">' + Asset_Group + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-QuantityField">' + Quantity + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        //rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Objects_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Object_Delete(this.name)" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        rowdetails += '<div id="imgDiv" class="col-md-12">'
        rowdetails += '<div class="el-card-item">'
        rowdetails += '<img id="imgsrc" src="'+image+'" width="50%" height="50%" alt="user">'
        
        rowdetails += '</div>'
        rowdetails += '</div>'
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyObjects').append(rowdetails);

}
//init
function InitObjectRecords() {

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
                Locations_Qry();
                Departments_Qry();
                Categories_Qry();
                Groups_Qry();
                Objects_Qry();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}