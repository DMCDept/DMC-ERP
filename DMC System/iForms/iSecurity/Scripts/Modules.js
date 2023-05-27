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
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
            }
        });
}
function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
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
            ModulesQry();
           GenrateLangTabs();
        }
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
                ShowLanguageDetail(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
            }
        });
}
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#div_Modules", "before");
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
function ShowLanguageDetail(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageListdetail = jQuery('#ulLanguagesdetail').html();
    var LanguageContentdetail = jQuery('#langtabContentdetail').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#div_Modules", "before");
        return;
    }

    for (il = 0; il < rows.iDataLang.length; ++il) {
        let langDetail = '';
        let langContentDetail = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        var langlinkdetail = '';
        langlinkdetail = LanguageListdetail.replace('>Standard<!----><', '>' + NativeName + '<');
        langlinkdetail = langlinkdetail.replace('"languageClassdetail"', '"' + Class + '"');
        langlinkdetail = langlinkdetail.replace('#DataTabStandarddetail', "#" + NodeName.toLowerCase() + 'DetailDataTab');

        var langtabdetail = '';
        langtabdetail = LanguageContentdetail.replace('id="DataTabStandarddetail"', 'id="' + NodeName.toLowerCase() + 'DetailDataTab"');

        langDetail = langDetail + langlinkdetail;
        jQuery('#ulLanguagesdetail').append(langDetail);

        langContentDetail = langContentDetail + langtabdetail;
        jQuery('#langtabContentdetail').append(langContentDetail);
    }

    $("#langdefLbldetail").eq(0).addClass(["active"]);
    $("#DataTabStandarddetail").addClass(["active"]);

}

function ModulesQry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#ModulesLoad").removeClass("d-none");

    var argument = [];
    argument.push(''); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Modules_Sp_Qry";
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
                ShowModulesResults(response.d);
                ShowModules(response.d);
                $("#ModulesLoad").addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowModulesResults(result) {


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
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowModules(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
        return;
    }
    jQuery('#tbodyMain').html('');
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let sUID = row["sUID"];
        let Name = row["Name"];
        let Descriptions = row["Descriptions"];
        let UserName = row["UserName"];
        let IsActive = row["IsActive"];
        let IsAllow = row["IsAllow"];
        let Notes = row["Notes"];
        let iAccountQID = row["iAccountQID"];
        let iLangiUID = row["iLangiUID"];
        let iLangsUID = row["iLangsUID"];
        let iLangName = row["iLangName"];
        let iLangDescriptions = row["iLangDescriptions"];
        let iLangUserName = row["iLangUserName"];
        let iLangNotes = row["iLangNotes"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-Maintr">';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-MainiUID">' + iUID + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-MainName">' + Name + '</td>';

        if (IsActive === 'True')
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-MainIsActive" checked disabled="">' + '</td>';
        else
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-MainIsActive" disabled="">' + '</td>';

        if (IsAllow === 'True')
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-MainIsAllow" checked disabled="">' + '</td>';
        else
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-MainIsAllow" disabled="">' + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';


        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="ModulesView(this.name);" data-toggle="modal" data-target=".bs-showMain-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rowdetails += '</tr>';
    }
    $('#tbodyMain').append(rowdetails);
}

function ModulesView(Argu) {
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

    argument.push(Argu); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Modules_Sp_Qry";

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
                ViewModule(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
            }
        });


}
function ViewModule(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let sUID = row["sUID"];
    let Name = row["Name"];
    let Descriptions = row["Descriptions"];
    let UserName = row["UserName"];
    let IsActive = row["IsActive"];
    let IsAllow = row["IsAllow"];
    let Notes = row["Notes"];
    let iLangiUID = row["iLangiUID"];
    let iLangsUID = row["iLangsUID"];
    let iLangName = row["iLangName"];
    let iLangDescriptions = row["iLangDescriptions"];
    let iLangUserName = row["iLangUserName"];
    let iLangNotes = row["iLangNotes"];

    jQuery('#inputhiddenModule').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#labelName').text(Name);

    if (IsActive === true || IsActive === 'True')
        $("#checkboxActive").prop("checked", true);
    else
        $("#checkboxActive").prop("checked", false);

    if (IsAllow === true || IsAllow === 'True')
        $("#checkboxIsAllow").prop("checked", true);
    else
        $("#checkboxIsAllow").prop("checked", false);

    let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    let Descriptionstxt = document.querySelectorAll("[id='textareaDescriptions']");
    Notestxt[0].value = Notes;
    Descriptionstxt[0].value = Descriptions;
    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {
        let ill = ll + 1;
        var langrow = rows.iDataLocalize[ll];
        var ColumnName = langrow["ColumnName"];
        var DataText = langrow["DataText"];

        if (ColumnName === 'Notes')
            Notestxt[ill].value = DataText;

        if (ColumnName === 'Descriptions')
            Descriptionstxt[ill].value = DataText;
    }

    ModuleFormsQry(iQID);

}
function clearForm() {
    $('#inputhiddenModule').val('');
    $('#inputiUID').val('');
    $("#checkboxActive").prop("checked", false);
    $("#checkboxIsAllow").prop("checked", false);

    let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    let Descriptionstxt = document.querySelectorAll("[id='textareaDescriptions']");
    Notestxt[0].value = '';
    Descriptionstxt[0].value = '';
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');
    for (il = 0; il < LangRows.length; ++il) {
            Notestxt[il].value = '';
            Descriptionstxt[il].value = '';
    }
    clearDetailForm();
}

function Modules_Save() {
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

    let iQID = $('#inputhiddenModule').val();

    if (iQID === '') {
        argument.push('');//iQID   0
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
    }
    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID
    let Name = jQuery('#labelName').text();
    argument.push(Name); //sUID
    argument.push(Name); //Name
    let Descriptionstxt = document.querySelectorAll("[id='textareaDescriptions']");
    let Descriptions = Descriptionstxt[0].value;
    argument.push(Descriptions); //Descriptions
    let IsActive = '';
    if ($("#checkboxIsAllow").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive); //IsActive
    let IsAllow = '';
    if ($("#checkboxActive").is(':checked'))
        IsAllow = true;
    else
        IsAllow = false;
    argument.push(IsAllow); //IsAllow
    let Notestxt = document.querySelectorAll("[id='textareaNotes']");
    let Notes = Notestxt[0].value;
    argument.push(Notes); //Notes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Modules_Sp_Upd";

    //if (iQID === '') {
    //    srv = "/iServices/Core/Sys/Modules.asmx/iSys_Permissions_Sp_Ins";
    //}
    //else {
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
                //if (iQID === '') ShowNewDevices(response.d);
                //else UpdateDevicesRow(response.d);
                //saveTableLocalizations(response.d);
                ModulesQry();
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function ModulesDelete() {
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


    let iQID = $('#inputhiddenModule').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Modules_Sp_Del";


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
                ModulesQry();
                clearForm();
                $('.bs-showMain-modal-lg').modal('hide');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });

}

function ModuleFormsQry(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#DetailLoad").removeClass("d-none");

    var argument = [];
    argument.push(''); //iQID
    argument.push(Argu); //ModuleQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Module_Forms_Sp_Qry";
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
                ShowModuleForms(response.d);
                $("#DetailLoad").addClass("d-none");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowModuleForms(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
        return;
    }

    jQuery('#tbodyDetail').html('');

    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let sUID = row["sUID"];
        let Name = row["Name"];
        let Descriptions = row["Descriptions"];
        let UserName = row["UserName"];
        let ModuleQID = row["ModuleQID"];
        let IsActive = row["IsActive"];
        let IsAllow = row["IsAllow"];
        let Notes = row["Notes"];
        let iAccountQID = row["iAccountQID"];
        let iLangiUID = row["iLangiUID"];
        let iLangsUID = row["iLangsUID"];
        let iLangName = row["iLangName"];
        let iLangDescriptions = row["iLangDescriptions"];
        let iLangUserName = row["iLangUserName"];
        let iLangNotes = row["iLangNotes"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
        let ModuleQID_Name = row["ModuleQID_Name"];
        let iLangModuleQID_Name = row["iLangModuleQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iUID">' + iUID + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Name">' + Name + '</td>';

        if (IsActive === 'True')
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsActive" checked disabled="">' + '</td>';
        else
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsActive" disabled="">' + '</td>';

        if (IsAllow === 'True')
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsAllow" checked disabled="">' + '</td>';
        else
            rowdetails += '<td class="align-middle text-center">' + '<input type="checkbox" id="' + iQID + '-IsAllow" disabled="">' + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-Notes">' + Notes + '</td>';


        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="ModuleFormsView(this.name);" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rowdetails += '</tr>';
    }
    $('#tbodyDetail').append(rowdetails);
}

function ModuleForms_Save() {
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

    let iQID = $('#inputhiddenModuleForm').val();

    //if (iQID === '') {
    //    argument.push('');//iQID   0
    //}
    //else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
    //}
    let iUID = jQuery('#inputiUIDDetail').val();
    argument.push(iUID); //iUID
    let Name = jQuery('#labelNameDetail').text();
    argument.push(Name); //sUID
    argument.push(Name); //Name
    let Descriptionstxt = document.querySelectorAll("[id='textareaDetailDescriptions']");
    let Descriptions = Descriptionstxt[0].value;
    argument.push(Descriptions); //Descriptions
    let ModuleQID = $('#inputhiddenModule').val();
    argument.push(ModuleQID); //ModuleQID
    let IsActive = '';
    if ($("#checkboxActiveDetail").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive); //IsActive
    let IsAllow = '';
    if ($("#checkboxIsAllowDetail").is(':checked'))
        IsAllow = true;
    else
        IsAllow = false;
    argument.push(IsAllow); //IsAllow
    let Notestxt = document.querySelectorAll("[id='textareaDetailNotes']");
    let Notes = Notestxt[0].value;
    argument.push(Notes); //Notes

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Module_Forms_Sp_Upd";

    //if (iQID === '') {
    //    srv = "/iServices/Core/Sys/Modules.asmx/iSys_Permissions_Sp_Ins";
    //}
    //else {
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
                //if (iQID === '') ShowNewDevices(response.d);
                //else UpdateDevicesRow(response.d);
                //saveTableLocalizations(response.d);
                ModuleFormsQry($('#inputhiddenModule').val());
                clearDetailForm();
                $('#inputhiddenModuleForm').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function ModuleFormsView(Argu) {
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
    argument.push(Argu); //iQID
    argument.push(''); //ModuleQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Module_Forms_Sp_Qry";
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
                ViewModuleForms(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#div_Modules", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ViewModuleForms(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div_Modules", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let sUID = row["sUID"];
    let Name = row["Name"];
    let Descriptions = row["Descriptions"];
    let UserName = row["UserName"];
    let ModuleQID = row["ModuleQID"];
    let IsActive = row["IsActive"];
    let IsAllow = row["IsAllow"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let iLangiUID = row["iLangiUID"];
    let iLangsUID = row["iLangsUID"];
    let iLangName = row["iLangName"];
    let iLangDescriptions = row["iLangDescriptions"];
    let iLangUserName = row["iLangUserName"];
    let iLangNotes = row["iLangNotes"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
    let ModuleQID_Name = row["ModuleQID_Name"];
    let iLangModuleQID_Name = row["iLangModuleQID_Name"];

    jQuery('#inputhiddenModuleForm').val(iQID);
    jQuery('#inputiUIDDetail').val(iUID);
    jQuery('#labelNameDetail').text(Name);

    if (IsActive === true || IsActive === 'True')
        $("#checkboxActiveDetail").prop("checked", true);
    else
        $("#checkboxActiveDetail").prop("checked", false);

    if (IsAllow === true || IsAllow === 'True')
        $("#checkboxIsAllowDetail").prop("checked", true);
    else
        $("#checkboxIsAllowDetail").prop("checked", false);

    let Notestxt = document.querySelectorAll("[id='textareaDetailNotes']");
    let Descriptionstxt = document.querySelectorAll("[id='textareaDetailDescriptions']");
    Notestxt[0].value = Notes;
    Descriptionstxt[0].value = Descriptions;
    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {
        let ill = ll + 1;
        var langrow = rows.iDataLocalize[ll];
        var ColumnName = langrow["ColumnName"];
        var DataText = langrow["DataText"];

        if (ColumnName === 'Notes')
            Notestxt[ill].value = DataText;

        if (ColumnName === 'Descriptions')
            Descriptionstxt[ill].value = DataText;
    }

}
function clearDetailForm() {
    $('#inputiUIDDetail').val('');
    $("#checkboxActiveDetail").prop("checked", false);
    $("#checkboxIsAllowDetail").prop("checked", false);

    let Notestxt = document.querySelectorAll("[id='textareaDetailNotes']");
    let Descriptionstxt = document.querySelectorAll("[id='textareaDetailDescriptions']");
    Notestxt[0].value = '';
    Descriptionstxt[0].value = '';
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');
    for (il = 0; il < LangRows.length; ++il) {
        Notestxt[il].value = '';
        Descriptionstxt[il].value = '';
    }
}

function ModuleFormsDelete() {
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


    let iQID = $('#inputhiddenModuleForm').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Sys/Modules.asmx/iSys_Module_Forms_Sp_Del";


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
                ModuleFormsQry($('#inputhiddenModule').val());
                clearDetailForm();
                $('.bs-addDetail-modal-lg').modal('hide');
                $('#inputhiddenModuleForm').val('');

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });

}

