jQuery(window).ready(
    function () {
        InitExtensions();
    }
);

//Save
function Extensions_Save() {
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

    let iQID = $('#inputhiddenExtension').val();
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


    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2

    let ID = jQuery('#inputID').val();
    argument.push(ID);//ID    3

    let Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name    4

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     5

    let Separator = jQuery('#inputSeparator').val();
    argument.push(Separator);//Separator    6

    let EnabledValues = jQuery('#inputEnabledValues').val();
    argument.push(EnabledValues);//EnabledValues    7

    let IsEnabled = '';
    if ($("#checkboxIsEnabled").is(':checked'))
        IsEnabled = true;
    else
        IsEnabled = false;
    argument.push(IsEnabled);//IsEnabled    8


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Upd";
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
                //saveTableLocalizations(response.d);
                if (iQID === '') ShowNewExtension(response.d);
                else UpdateExtensionRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Extension Saved Successfully!', "Success", "#divExtensions", "before");
                else AlertDissmissalText('Extension Updated Successfully!', "Success", "#divExtensions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });
}

function ShowNewExtension(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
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
        var Separator = row["Separator"];
        var IsEnabled = row["IsEnabled"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-SeparatorField">' + Separator + '</td>';

        //Check IsEnabled
        newrowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';

        if (IsEnabled === 'True')
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledField" checked disabled="">';
        else
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledField" disabled="">';

        newrowdetails += '<label class="custom-control-label" for="' + iQID + '-IsEnabledField">&nbsp;</label>';
        newrowdetails += '</div></td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Extensions_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Extensions_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyExtensions').prepend(newrowdetails);

}

function UpdateExtensionRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenExtension').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    var Name = row[4];
    var Separator = row[5];
    var IsEnabled = row[8];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-SeparatorField').text(Separator);
    if (IsEnabled === 'True' || IsEnabled === true)
        UpdRow.find('#' + iQID + '-IsEnabledField').prop("checked", true);
    else
        UpdRow.find('#' + iQID + '-IsEnabledField').prop("checked", false);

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


    var iQID = $('#inputhiddenExtension').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Extensions]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }
        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Extension Localizations Was Not Saved!', "Danger", "#divExtensions", "before");
                else AlertDissmissalText('Extension Localizations Saved Successfully!', "Success", "#divExtensions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });
}

//Delete
function Extensions_Delete() {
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


    iQID = $('#inputhiddenExtension').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Del";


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
                $('#inputhiddenExtension').val();
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Extension, it is Already Used!', "Danger", "#divExtensions", "before");
                else {
                    Extensions_Qry('Search');
                    AlertDissmissalText('Extension Deleted Successfully!', "Warning", "#divExtensions", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });

}

function DeleteExtension(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenExtension').val(iQID);

}

//Qry
function Extensions_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ExtensionsLoad").removeClass(["d-none"]);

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
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
                if (event === 'load') {
                    ShowLanguage(response.d);
                }
                ShowExtensionsResults(response.d);
                ShowExtensions(response.d);
                $("#ExtensionsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });


}

function ShowExtensionsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowExtensions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyExtensions').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update Extension');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Separator = row["Separator"];
        var IsEnabled = row["IsEnabled"];



        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-SeparatorField">' + Separator + '</td>';

        //Check IsEnabled
        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';

        if (IsEnabled === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledField" disabled="">';

        rowdetails += '<label class="custom-control-label" for="' + iQID + '-IsEnabledField">&nbsp;</label>';
        rowdetails += '</div></td>';

        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Extensions_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Extensions_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyExtensions').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divExtensions", "before");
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

//View
function Extensions_View(event, iQID) {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
                    ViewExtension(response.d);
                   // viewTableLocalizations(response.d);
                    ExtensionValues_Qry();
                }
                if (event === 'DeleteCick')
                    DeleteExtension(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });


}

function ViewExtension(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var ID = row["ID"];
    var Name = row["Name"];
    var Description = row["Description"];
    var Separator = row["Separator"];
    var EnabledValues = row["EnabledValues"];
    var IsEnabled = row["IsEnabled"];
    var iAccountQID = row["iAccountQID"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];


    $('#inputhiddenExtension').val(iQID);
    $('#inputhiddenExtensionSeparator').val(Separator);

    $("#detailTab").removeClass(["disabled"]);

    var standardDiv = jQuery('#DataTabStandard');

    //basictab
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputID').val(ID);
    jQuery('#inputSeparator').val(Separator);
    jQuery('#inputEnabledValues').val(EnabledValues);

    if (EnabledValues === "2") { $("#inputValue2").removeAttr("disabled"); }
    if (EnabledValues === "3") {
        $("#inputValue2").removeAttr("disabled");
        $("#inputValue3").removeAttr("disabled");
    }
    if (EnabledValues === "4") {
        $("#inputValue2").removeAttr("disabled");
        $("#inputValue3").removeAttr("disabled");
        $("#inputValue4").removeAttr("disabled");
    }

    if (IsEnabled === true || IsEnabled === 'True')
        $("#checkboxIsEnabled").prop("checked", true);
    else
        $("#checkboxIsEnabled").prop("checked", false);

    //systemtab
    jQuery('#labeliQID').text(iQID);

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

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }


    let ExtensioniQID = $('#inputhiddenExtension').val();
    let ObjectName = '[iWrm].[Extensions]';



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


        if (ColumnName === 'Note')
            langDiv.find('#textareaNote').val(DataText);

    }


}

//tableDetail

//Values Save
function ExtensionValues_Save() {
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

    let ExtensionQID = $('#inputhiddenExtension').val();
    let iQID = $('#inputhiddenExtension_Value').val();

    if (iQID === '') {
        argument.push('');//iQID   0
        argument.push(ExtensionQID);//ExtensionQID   1
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        argument.push(ExtensionQID);//ExtensionQID  2
    }

    let iUID = jQuery('#inputiUIDDetail').val();
    argument.push(iUID);//iUID    3

    let ID = jQuery('#inputIDDetail').val();
    argument.push(ID);//ID    4

    let Name = jQuery('#inputNameDetail').val();
    argument.push(Name);//Name    5

    argument.push('');//Description     6
    let Value1 = jQuery('#inputValue1').val();
    argument.push(Value1);//Value1     7

    let Value2 = jQuery('#inputValue2').val();
    argument.push(Value2);//Value2     8

    let Value3 = jQuery('#inputValue3').val();
    argument.push(Value3);//Value3     9

    let Value4 = jQuery('#inputValue4').val();
    argument.push(Value4);//Value4     10 

    argument.push('');//Series     11

    let IsEnabled = '';
    if ($("#checkboxIsEnabledDetail").is(':checked'))
        IsEnabled = true;
    else
        IsEnabled = false;
    argument.push(IsEnabled);//IsEnabled    12


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Upd";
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
                if (iQID === '') ShowNewExtension_Value(response.d);
                else { UpdateExtension_ValueRow(argument); }
                clearDetailForm();
                AlertDissmissalText('Extension Value Saved Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });
}

function ShowNewExtension_Value(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';


    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Series = row["Series"];
        var IsEnabled = row["IsEnabled"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-Detailtr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        // newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameFieldDetail">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-SeriesFieldDetail">' + Series + '</td>';

        //Check IsEnabled
        newrowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';

        if (IsEnabled === 'True')
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledFieldDetail" checked disabled="">';
        else
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledFieldDetail" disabled="">';

        newrowdetails += '<label class="custom-control-label" for="' + iQID + '-IsEnabledFieldDetail">&nbsp;</label>';
        newrowdetails += '</div></td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="ExtensionValues_View(' + "'ViewCick'" + ', this.name);return false;' + '" ><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="ExtensionValues_View(' + "'DeleteCick'" + ', this.name);return false;" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyExtension_Values').prepend(newrowdetails);

}

function UpdateExtension_ValueRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenExtension_Value').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-Detailtr');

    // var iUID = row[3];
    let Name = row[5];
    let Separator = $('#inputhiddenExtensionSeparator').val();
    let Value1 = row[7];
    let Value2 = row[8];
    let Value3 = row[9];
    let Value4 = row[10];
    var IsEnabled = row[12];

    let serializeValues = Value1;
    if (Value2 !== "")
        serializeValues += Separator + Value2;
    if (Value3 !== "")
        serializeValues += Separator + Value3;
    if (Value4 !== "")
        serializeValues += Separator + Value4;

    var Series = serializeValues;

    //UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameFieldDetail').text(Name);
    UpdRow.find('#' + iQID + '-SeriesFieldDetail').text(Series);

    if (IsEnabled === 'True' || IsEnabled === true)
        UpdRow.find('#' + iQID + '-IsEnabledFieldDetail').prop("checked", true);
    else
        UpdRow.find('#' + iQID + '-IsEnabledFieldDetail').prop("checked", false);

}

//Values Delete
function ExtensionValues_Delete() {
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


    iQID = $('#inputhiddenExtension_Value').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Del";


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
                $('#inputhiddenExtension_Value').val();
                jQuery('#' + iQID + '-Detailtr').remove();
                AlertDissmissalText('Extension Value Deleted Successfully!', "Warning", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });

}

function DeleteExtension_Value(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenExtension_Value').val(iQID);

}

//Values Query
function ExtensionValues_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ExtensionQID = $('#inputhiddenExtension').val();
    var argument = [];
    argument.push('');//iQID  
    argument.push(ExtensionQID);//ExtensionQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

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
                ShowExtension_Values(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });


}

function ShowExtension_Values(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyExtension_Values').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Series = row["Series"];
        var IsEnabled = row["IsEnabled"];



        rowdetails += '<tr class="align-content-center" id="' + iQID + '-Detailtr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        //rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameFieldDetail">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SeriesFieldDetail">' + Series + '</td>';

        //Check IsEnabled
        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';

        if (IsEnabled === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledFieldDetail" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-IsEnabledFieldDetail" disabled="">';

        rowdetails += '<label class="custom-control-label" for="' + iQID + '-IsEnabledFieldDetail">&nbsp;</label>';
        rowdetails += '</div></td>';

        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="ExtensionValues_View(' + "'ViewCick'" + ', this.name);return false;' + '"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="ExtensionValues_View(' + "'DeleteCick'" + ', this.name);return false;" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyExtension_Values').append(rowdetails);

}

//Values View
function ExtensionValues_View(event, iQID) {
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
    let ExtensionQID = $('#inputhiddenExtension_Value').val();

    argument.push(iQID);//iQID
    argument.push(ExtensionQID);//ExtensionQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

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
                if (event === 'ViewCick') ViewExtension_Value(response.d);
                if (event === 'DeleteCick') DeleteExtension_Value(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divExtensions", "before");
            }
        });


}
function ViewExtension_Value(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divExtensions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var ExtensionQID = row["ExtensionQID"];
    var iUID = row["iUID"];
    var ID = row["ID"];
    var Name = row["Name"];
    var Value1 = row["Value1"];
    var Value2 = row["Value2"];
    var Value3 = row["Value3"];
    var Value4 = row["Value4"];
    var Series = row["Series"];
    var IsEnabled = row["IsEnabled"];


    $('#inputhiddenExtension').val(ExtensionQID);
    $('#inputhiddenExtension_Value').val(iQID);

    //basictab
    jQuery('#inputiUIDDetail').val(iUID);
    jQuery('#inputIDDetail').val(ID);
    jQuery('#inputNameDetail').val(Name);
    jQuery('#inputValue1').val(Value1);
    jQuery('#inputValue2').val(Value2);
    jQuery('#inputValue3').val(Value3);
    jQuery('#inputValue4').val(Value4);
    jQuery('#inputSeries').val(Series);

    if (IsEnabled === true || IsEnabled === 'True')
        $("#checkboxIsEnabledDetail").prop("checked", true);
    else
        $("#checkboxIsEnabledDetail").prop("checked", false);

}

//Clear
function clearForm() {
    jQuery('#tbodyExtension_Values').html('');
    $("#detailTab").addClass(["disabled"]);

    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputiUID').val("");
    basicDataDiv.find("#inputID").val("");
    basicDataDiv.find("#inputSeparator").val("");
    basicDataDiv.find("#inputEnabledValues").val(1);
    $("#checkboxIsEnabled").prop("checked", true);

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }

    $("#inputValue2").attr("disabled", "true");
    $("#inputValue3").attr("disabled", "true");
    $("#inputValue4").attr("disabled", "true");
    $('#inputhiddenExtension').val();
} 
function clearDetailForm() {
    //value inputs


    var valuesDataDiv = jQuery('#valuestab');
    valuesDataDiv.find('#inputNameDetail').val("");
    valuesDataDiv.find("#inputIDDetail").val("");
    valuesDataDiv.find("#inputiUIDDetail").val("");
    $("#checkboxIsEnabledDetail").prop("checked", true);
    valuesDataDiv.find("#inputValue1").val("");
    valuesDataDiv.find("#inputValue2").val("");
    valuesDataDiv.find("#inputValue3").val("");
    valuesDataDiv.find("#inputValue4").val("");

    $('#inputhiddenExtension_Value').val();
}

//init
function InitExtensions() {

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
                Extensions_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

