jQuery(window).ready(
    function () {
        InitDepartments();
    }
);

//Save
function Departments_Save() {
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

    let iQID = $('#inputhiddenDepartment').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');


    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    let DepartmentQID = jQuery('#SelectDepartment').val();
    if (DepartmentQID === 'Load')
        DepartmentQID = '';
    argument.push(DepartmentQID);//DepartmentQID    5

    argument.push('');//iLevel     6
    argument.push('');//iSub     7
    argument.push('');//iPath     8
    argument.push('');//iModify     9


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Upd";
    }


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
                saveTableLocalizations(response.d);
                if (iQID === '') ShowNewDepartment(response.d);
                else UpdateDepartmentRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Department Saved Successfully!', "Success", "#divDepartments", "before");
                else AlertDissmissalText('Department Saved Successfully!', "Success", "#divDepartments", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });
}

function ShowNewDepartment(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var DepartmentQID_Name = row["DepartmentQID_Name"];
        var iLevel = row["iLevel"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DepartmentQID_NameField">' + DepartmentQID_Name + '</td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Departments_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Departments_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyDepartments').prepend(newrowdetails);

}

function UpdateDepartmentRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenDepartment').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    var Name = row[3];
    var DepartmentQID = row[5];
        getDepartmentName(DepartmentQID);
    var DepartmentQID_Name = $('#inputhiddenDepartmentName').val();
    var iLevel = row[6];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-DepartmentQID_NameField').text(DepartmentQID_Name);
    UpdRow.find('#' + iQID + '-iLevelField').text(iLevel);

}

function getDepartmentName(iQID) {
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
    argument.push(iQID);//iQID
    argument.push('');//DepartmentQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                initDepartmentName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDepartment", "after");
            }
        });


}

function initDepartmentName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var DepartmentQID = row["iQID"];
    var DepartmentQID_Name = row["Name"];

    $('#inputhiddenDepartmentName').val(DepartmentQID_Name);
}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var iQID = $('#inputhiddenDepartment').val();

    var langArgu = [];

    let ObjectName = '[iHrE].[Departments]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
                let SaveResponse = response.d;
                if (SaveResponse.includes('0')) AlertDissmissalText('Department Localizations Was Not Saved!', "Danger", "#divDepartments", "before");
                else AlertDissmissalText('Department Localizations Saved Successfully!', "Success", "#divDepartments", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });
}

//Delete
function Departments_Delete() {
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


    let iQID = $('#inputhiddenDepartment').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/Departments.asmx/iHrE_Departments_Sp_Del";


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
                let SaveResponse = response.d;
                $('#inputhiddenDepartment').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Department, it is Already Used!', "Danger", "#divDepartments", "before");
                else {
                    Departments_Qry('Search');
                    AlertDissmissalText('Department Deleted Successfully!', "Warning", "#divDepartments", "before");
                }
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });

}

function DeleteDepartments(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenDepartment').val(iQID);

}

//Qry
function Departments_Qry(event) {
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
    let Top = 'Top ' + $('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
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
                //if (event === 'load') {
                //    ShowLanguage(response.d);
                //}
                ShowDepartmentResults(response.d);
                ShowDepartments(response.d);
                $("#DepartmentsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });


}

function ShowDepartmentResults(result) {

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
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowDepartments(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyDepartments').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    if (rows.iData.length !== 0) {
        $("#SelectDepartment").removeAttr("disabled");
    }

    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var DepartmentQID_Name = row["DepartmentQID_Name"];
        var iLevel = row["iLevel"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DepartmentQID_NameField">' + DepartmentQID_Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Departments_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Departments_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';        
    }
    $('#tbodyDepartments').append(rowdetails);

}

//function ShowLanguage(result) {
//    var rows = jQuery.parseJSON(result);

//    var cls = rows.iClass;
//    var LanguageList = jQuery('#ulLanguages').html();
//    var LanguageContent = jQuery('#langtabContent').html();


//    if (cls !== "Success") {
//        AlertDissmissalText(cls, "#divDepartments", "before");
//        return;
//    }

//    let inputlang = '';



//    for (il = 0; il < rows.iDataLang.length; ++il) {
//        let lang = '';
//        let langContent = '';

//        var langrow = rows.iDataLang[il];
//        var NodeName = langrow["NodeName"];
//        var Name = langrow["Name"];
//        var NaturalName = langrow["NaturalName"];
//        var Class = langrow["Class"];
//        var Icon = langrow["Icon"];
//        var NativeName = langrow["NativeName"];

//        if (inputlang !== '')
//            inputlang += ',';


//        var langlink = '';
//        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
//        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
//        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

//        var langtab = '';
//        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

//        lang = lang + langlink;
//        jQuery('#ulLanguages').append(lang);

//        langContent = langContent + langtab;
//        jQuery('#langtabContent').append(langContent);
//        inputlang += NodeName;
//    }


//    $('#inputhiddenLangs').val(inputlang);
//    $("#langdefLbl").eq(0).addClass(["active"]);
//    $("#DataTabStandard").addClass(["active"]);

//}

//View
function Departments_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
    argument.push('');//DepartmentQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                if (event === 'ViewCick') {
                    ViewDepartment(response.d);
                    ViewSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteDepartments(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepartments", "before");
            }
        });


}

function ViewDepartment(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let DepartmentQID = row["DepartmentQID"];
    let iLevel = row["iLevel"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let DepartmentQID_Name = row["DepartmentQID_Name"];

    let EmptyLbl = 'This Field Is Empty';

    if (iLevel !== "1") {
        $("#SelectDepartment").removeAttr("disabled");
    }

    $('#inputhiddenDepartmentName').val(DepartmentQID_Name);
    $('#inputhiddenDepartment').val(iQID);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab
    standardDiv.find('#inputName').val(Name);
    basicDiv.find('#inputiUID').val(iUID);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelDepartmentQID').text(DepartmentQID);
    if (DepartmentQID === '')
        jQuery('#labelDepartmentQID').text(EmptyLbl);

    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var DepartmentQID = row["DepartmentQID"];
    var DepartmentQID_Name = row["DepartmentQID_Name"];

    if (DepartmentQID !== '') {
        let departmentoption = '<optgroup id="optgroupSelecteddepartmentoption" label="Selected Department">\n';
        departmentoption += '<option value="' + DepartmentQID + '">' + DepartmentQID_Name + '</option>\n';
        departmentoption += '</optgroup>';
        jQuery('#SelectDepartment').prepend(departmentoption);
        jQuery('#SelectDepartment').val(DepartmentQID);
        $("#SelectDepartment").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepartments", "before");
        return;
    }

    let BusinessiQID = $('#inputhiddenDepartment').val();
    let ObjectName = '[iHrE].[Departments]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');
        
        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);

    }


}

//Clear
function clearForm() {
    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputiUID').val("");

    jQuery('#SelectDepartment').val('');
    $("#SelectDepartment").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelecteddepartmentoption").remove();

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#inputName').val('');
    }
}

//init
function InitDepartments() {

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
                Departments_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

