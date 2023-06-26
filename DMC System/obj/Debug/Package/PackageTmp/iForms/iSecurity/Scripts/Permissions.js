jQuery(window).ready(
    function () {
        initMainStyle();
        CheckEmployee();
    }
);

function initMainStyle() {
    $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
    $(".left-sidebar").attr("data-sidebarbg", "skin5");
    $(".logo-text").text("Security");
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
                AlertDissmissalText(err, "Danger", "#divPermissions", "before");
            }
        });
}
function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPermissions", "before");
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

        if (employee === '') {
            $('#inputhiddenEmployee').val(iQID);
            Permissions_Qry();
            GenrateLangTabs();
        }
    }
}

//Permissions
function Permissions_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#PermissionsLoad").removeClass("d-none");

    //let ModuleForm = jQuery('#inputhiddenModuleForm').val();
    //var Argus = ModuleForm.split('|', 2);
    //let ModuleQID = Argus[0];
    //let FormQID = Argus[1];
    //argument.push(ModuleQID); //ModuleQID
    //argument.push(FormQID); //FormQID

    var argument = [];
    argument.push(''); //iQID
    argument.push(''); //ModuleQID
    argument.push(''); //FormQID
    argument.push(''); //LanguageQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push(''); //Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword);//Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Qry";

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
                ShowPermissions(response.d);
                ShowPermissionsResults(response.d);
                $("#PermissionsLoad").addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPermissions", "before");
            }
        });

}
function ShowPermissionsResults(result) {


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
        AlertDissmissalText(msg, cls, "#divPermissions", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowPermissions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPermissions", "before");
        return;
    }
    jQuery('#tbodyPermissions').html('');

    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let UserName = row["UserName"];
        let ModuleQID = row["ModuleQID"];
        let FormQID = row["FormQID"];
        let LanguageQID = row["LanguageQID"];
        let CultureQID = row["CultureQID"];
        let IsAllow = row["IsAllow"];
        let Permission = row["Permission"];
        let Notes = row["Notes"];
        let iAccountQID = row["iAccountQID"];
        let iLangUserName = row["iLangUserName"];
        let iLangPermission = row["iLangPermission"];
        let iLangNotes = row["iLangNotes"];
        let FormQID_Name = row["FormQID_Name"];
        let iLangFormQID_Name = row["iLangFormQID_Name"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
        let LanguageQID_Name = row["LanguageQID_Name"];
        let iLangLanguageQID_Name = row["iLangLanguageQID_Name"];
        let ModuleQID_Name = row["ModuleQID_Name"];
        let iLangModuleQID_Name = row["iLangModuleQID_Name"];
        let ModuleFormName = ModuleQID_Name;
        if (FormQID_Name !== '' && FormQID_Name !== undefined)
            ModuleFormName += ' - ' + FormQID_Name;
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-MainPK">' + ModuleFormName + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Permission">' + Permission + '</td>';
        if (IsAllow === 'True')
            rowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsAllow" checked disabled=""></td>';
        else
            rowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsAllow" disabled=""></td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Permissions_View(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Permissions_View(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPermissions').append(rowdetails);
}

//Save
function Permissions_Save() {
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

    let iQID = $('#inputhiddenPermissions').val();

    if (iQID === '') {
        argument.push('');//iQID   0
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
    }
    let UserName = jQuery('#labelUsername').text();
    argument.push(UserName); //UserName
    let ModuleForm = jQuery('#inputhiddenModuleForm').val();
    var Argus = ModuleForm.split('|', 2);
    let ModuleQID = Argus[0];
    let FormQID = Argus[1];
    argument.push(ModuleQID); //ModuleQID
    argument.push(FormQID); //FormQID
    let LanguageQID = jQuery('#inputhiddenLanguageQID').val();
    argument.push(LanguageQID); //LanguageQID
    let CultureQID = jQuery('#inputhiddenCultureQID').val();
    argument.push(CultureQID); //CultureQID
    let IsAllow = '';
    if ($("#checkboxIsAllow").is(':checked'))
        IsAllow = true;
    else
        IsAllow = false;
    argument.push(IsAllow); //IsAllow
    //let Permission = jQuery('#SelectPermission').val();
    //argument.push(Permission); //Permission
    let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    let Notes = Notestxt[0].value;
    argument.push(Notes); //Notes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Upd";

    //if (iQID === '') {
    //    srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Ins";
    //}
    //else {
    //    srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Upd";
    //}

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
                if (iQID === '') ShowNewDevices(response.d);
                else UpdateDevicesRow(response.d);
                //saveTableLocalizations(response.d);
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function ShowNewDevices(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let iQID = row["iQID"];
        let UserName = row["UserName"];
        let ModuleQID = row["ModuleQID"];
        let FormQID = row["FormQID"];
        let LanguageQID = row["LanguageQID"];
        let CultureQID = row["CultureQID"];
        let IsAllow = row["IsAllow"];
        let Permission = row["Permission"];
        let Notes = row["Notes"];
        let iLangUserName = row["iLangUserName"];
        let iLangPermission = row["iLangPermission"];
        let iLangNotes = row["iLangNotes"];
        let FormQID_Name = row["FormQID_Name"];
        let iLangFormQID_Name = row["iLangFormQID_Name"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
        let LanguageQID_Name = row["LanguageQID_Name"];
        let iLangLanguageQID_Name = row["iLangLanguageQID_Name"];
        let ModuleQID_Name = row["ModuleQID_Name"];
        let iLangModuleQID_Name = row["iLangModuleQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-ModuleForm">' + ModuleQID_Name - FormQID_Name + '</td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Permission">' + Permission + '</td>';
        if (IsAllow === 'True')
            newrowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsAllow" checked disabled=""></td>';
        else
            newrowdetails += '<td class="align-middle text-center"><input type="checkbox" id="' + iQID + '-IsAllow" disabled=""></td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Permissions_View(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Permissions_View(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';


    }

    $('#tbodyPermissions').prepend(newrowdetails);

}
function UpdateDevicesRow(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];
    let iQID = row["iQID"];
    let UserName = row["UserName"];
    let ModuleQID = row["ModuleQID"];
    let FormQID = row["FormQID"];
    let LanguageQID = row["LanguageQID"];
    let CultureQID = row["CultureQID"];
    let IsAllow = row["IsAllow"];
    let Permission = row["Permission"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let iLangUserName = row["iLangUserName"];
    let iLangPermission = row["iLangPermission"];
    let iLangNotes = row["iLangNotes"];
    let FormQID_Name = row["FormQID_Name"];
    let iLangFormQID_Name = row["iLangFormQID_Name"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
    let LanguageQID_Name = row["LanguageQID_Name"];
    let iLangLanguageQID_Name = row["iLangLanguageQID_Name"];
    let ModuleQID_Name = row["ModuleQID_Name"];
    let iLangModuleQID_Name = row["iLangModuleQID_Name"];

    //$('#inputhiddenPermissions').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');
        
    UpdRow.find('#' + iQID + '-ModuleForm').text(ModuleQID_Name + ' - ' + FormQID_Name);
    UpdRow.find('#' + iQID + '-Permission').text(Permission);
    UpdRow.find('#' + iQID + '-Notes').text(Notes);

    if (IsActive === true || IsActive === 'True')
        $('#' + iQID + '-IsActive').prop("checked", true);
    else
        $('#' + iQID + '-IsActive').prop("checked", false);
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

    var iQID = $('#inputhiddenPermissions').val();


    var langArgu = [];

    let ObjectName = '[iSys].[Permissions]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (il = 0; il < LangRows.length; ++il) {

        let ill = il + 1;

        var NodeName = LangRows[il];
        let LangNotes = Notes[ill].value;

        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);
        Field = 'Notes|' + LangNotes;
        langArgu.push(Field);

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPermissions", "before");
            }
        });
}

//Delete
function Permissions_Delete() {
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


    let iQID = $('#inputhiddenPermissions').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Del";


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
                Permissions_Qry();
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });

}

//View
function Permissions_View(iQID) {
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


    argument.push(iQID); //iQID
    argument.push(''); //ModuleQID
    argument.push(''); //FormQID
    argument.push(''); //LanguageQID
    argument.push('');//Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Permissions.asmx/iSys_Permissions_Sp_Qry";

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
                    ViewPermissions(response.d);
                    //clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPermissions", "before");
            }
        });


}
function ViewPermissions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPermissions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let UserName = row["UserName"];
    let ModuleQID = row["ModuleQID"];
    let FormQID = row["FormQID"];
    let LanguageQID = row["LanguageQID"];
    let CultureQID = row["CultureQID"];
    let IsAllow = row["IsAllow"];
    let Permission = row["Permission"];
    let Notes = row["Notes"];
    let iLangUserName = row["iLangUserName"];
    let iLangPermission = row["iLangPermission"];
    let iLangNotes = row["iLangNotes"];
    let FormQID_Name = row["FormQID_Name"];
    let iLangFormQID_Name = row["iLangFormQID_Name"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
    let LanguageQID_Name = row["LanguageQID_Name"];
    let iLangLanguageQID_Name = row["iLangLanguageQID_Name"];
    let ModuleQID_Name = row["ModuleQID_Name"];
    let iLangModuleQID_Name = row["iLangModuleQID_Name"];

    //let PermissionOption = '<option id="selectedPermissionOption" value="' + Permission + '"  disapled>' + Permission + '</option>\n';
    //jQuery('#SelectPermission').prepend(PermissionOption);
    //jQuery('#SelectPermission').val(Permission);
    //$("#SelectPermission").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});

    jQuery('#inputhiddenPermissions').val(iQID);
    jQuery('#inputhiddenLanguageQID').val(LanguageQID);
    jQuery('#inputhiddenCultureQID').val(CultureQID);
    jQuery('#inputhiddenModuleForm').val(ModuleQID + "|" + FormQID);
    jQuery('#labelModuleForm').text(ModuleQID_Name + " - "  + FormQID_Name);

    jQuery('#labelUsername').text(UserName);

    if (IsAllow === true || IsAllow === 'True')
        $("#checkboxIsAllow").prop("checked", true);
    else
        $("#checkboxIsAllow").prop("checked", false);

    let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    Notestxt[0].value = Notes;
    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {
        let ill = ll + 1;
        var langrow = rows.iDataLocalize[ll];
        var ColumnName = langrow["ColumnName"];
        var DataText = langrow["DataText"];

        if (ColumnName === 'Notes')
            Notestxt[ill].value = DataText;
    }
}

//localization tabs
function GenrateLangTabs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/GenrateLangTabs";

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
                ShowLanguage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPermissions", "before");
            }
        });
}
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divPermissions", "before");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

//Clear
function clearForm() {
    $('#inputhiddenPermissions').val('');
    jQuery('#inputhiddenPermissions').val('');
    jQuery('#inputhiddenModuleForm').val('');
    jQuery('#labelModuleForm').text('');
    jQuery('#labelUsername').text('');


    $("#checkboxActive").prop("checked", false);

    let Notes = document.querySelectorAll("[id='textareaNotes']");
    Notes[0].value = "";

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');
    for (il = 0; il < LangRows.length; ++il) {
        Notes[il].value = "";
    }

    //jQuery('#SelectPermission').val('');
    //$("#SelectPermission").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
    $("#selectedPermissionOption").remove();
}