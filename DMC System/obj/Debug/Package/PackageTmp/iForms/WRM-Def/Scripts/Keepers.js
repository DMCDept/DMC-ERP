jQuery(window).ready(
    function () {
        InitKeepers();        
    }    
);

//Save
function Keepers_Save() {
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

    let event = '';
    let iQID = $('#inputhiddenKeeper').val();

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

    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID    3

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate);//FromDate     4

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate);//ToDate     5

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);//IsStoped    6

    let AllowConfirm = '';
    if ($("#checkboxAllowConfirm").is(':checked'))
        AllowConfirm = true;
    else
        AllowConfirm = false;
    argument.push(AllowConfirm);//AllowConfirm    7

    let ShowCost = '';
    if ($("#checkboxShowCost").is(':checked'))
        ShowCost = true;
    else
        ShowCost = false;
    argument.push(ShowCost);//ShowCost    8

    let Note = standardDiv.find('#textareaNote').val();
    argument.push(Note);//Note     9


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Upd";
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
                if (iQID === '') ShowNewKeeper(response.d);
                else UpdateKeeperRow(argument); 
                clearForm();               
                if (event === 'Insert') AlertDissmissalText('Keeper Saved Successfully!', "Success", "#divKeepers", "before");
                else AlertDissmissalText('Keeper Updated Successfully!', "Success", "#divKeepers", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divKeepers", "before");
            }
        });
}

function ShowNewKeeper(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var ContactQID_Name = row["ContactQID_Name"];
        var Note = row["Note"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-FromDateField">' + FromDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ToDateField">' + ToDate + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Keepers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Keepers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    
    $('#tbodyKeepers').prepend(newrowdetails);

}

function UpdateKeeperRow(data) {
    
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenKeeper').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    var ContactQID = row[3];
    var FromDate = row[4];
    var ToDate = row[5];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-FromDateField').text(FromDate);
    UpdRow.find('#' + iQID + '-ToDateField').text(ToDate);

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

   
    var iQID = $('#inputhiddenKeeper').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Keepers]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNote = langDiv.find('#textareaNote').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID
        
        if (LangNote !== '') {
            Field = 'Note|' + LangNote;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Keeper Localizations Was Not Saved!', "Danger", "#divKeepers", "before");
                else AlertDissmissalText('Keeper Localizations Saved Successfully!', "Success", "#divKeepers", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divKeepers", "before");
            }
        });
}

//Delete
function Keepers_Delete() {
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

   
    iQID = $('#inputhiddenKeeper').val();

    
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Del";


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
                $('#inputhiddenKeeper').val('');
                $('#inputhiddenContactQID').val('');
                $('#inputhiddenContactName').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Keeper, it is Already Used!', "Danger", "#divKeepers", "before");
                else {
                    Keepers_Qry('Search');
                    AlertDissmissalText('Keeper Deleted Successfully!', "Warning", "#divKeepers", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divKeepers", "before");
            }
        });
    
}

function DeleteKeeper(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenKeeper').val(iQID);

}

//Qry
function Keepers_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#KeepersLoad").removeClass(["d-none"]);
    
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
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Qry";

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
                ShowKeepersResults(response.d);
                ShowKeepers(response.d);
                $("#KeepersLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divKeepers", "before");
            }
        });
    
    
}

function ShowKeepersResults(result) {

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
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowKeepers(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyKeepers').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var ContactQID_Name = row["ContactQID_Name"];

       
        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-FromDateField">' + FromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ToDateField">' + ToDate + '</td>';
        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Keepers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Keepers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';      
    }
    $('#tbodyKeepers').append(rowdetails);     
    
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText( cls, "#divKeepers", "before");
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
function Keepers_View(event, iQID) {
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
    argument.push('');//ContactQID

    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Qry";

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
                    ViewKeeper(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteKeeper(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divKeepers", "before");
            }
        });


}

function ViewKeeper(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Note = row["Note"];
    let FromDate = row["FromDate"];
    let ToDate = row["ToDate"];
    let ContactQID = row["ContactQID"];
    let IsStoped = row["IsStoped"];
    let AllowConfirm = row["AllowConfirm"];
    let ShowCost = row["ShowCost"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let ContactQID_Name = row["ContactQID_Name"];

    //$('#inputhiddenContactName').val(ContactQID_Name);
    $('#inputhiddenKeeper').val(iQID);
    $('#inputhiddenContactQID').val(ContactQID);

    var standardDiv = jQuery('#DataTabStandard');
    //basictab
    standardDiv.find('#textareaNote').val(Note);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputFromDate').val(FromDate);
    $("#inputFromDate").on('dp.change', function (e) {
        $(this).val(FromDate);
    });
    jQuery('#inputToDate').val(ToDate);
    $("#inputToDate").on('dp.change', function (e) {
        $(this).val(ToDate);
    });

    
    if (IsStoped === true || IsStoped === 'True')
        $("#checkboxIsStoped").prop("checked", true);
    else
        $("#checkboxIsStoped").prop("checked", false);
    if (AllowConfirm === true || AllowConfirm === 'True')
        $("#checkboxAllowConfirm").prop("checked", true);
    else
        $("#checkboxAllowConfirm").prop("checked", false);
    if (ShowCost === true || ShowCost === 'True')
        $("#checkboxShowCost").prop("checked", true);
    else
        $("#checkboxShowCost").prop("checked", false);
    
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelContactQID').text(ContactQID);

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
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

   
    let ContactQID = row["ContactQID"];
    let ContactQID_Name = row["ContactQID_Name"];


    let contactoption = '<optgroup id="optgroupSelectedcontactoptions" label="Selected Conact">\n';
    contactoption += '<option value="' + ContactQID + '">' + ContactQID_Name + '</option>\n';
    contactoption += '</optgroup>';
    jQuery('#SelectContact').prepend(contactoption);
    jQuery('#SelectContact').val(ContactQID);
    $("#SelectContact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divKeepers", "before");
        return;
    }
    
    let KeeperiQID = $('#inputhiddenKeeper').val();
    let ObjectName = '[iWrm].[Keepers]';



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

//Clear
function clearForm() {
   // var basicDataDiv = jQuery('#basictab');
    jQuery('#inputiUID').val("");    
    jQuery('#inputFromDate').val('');
    jQuery("#inputToDate").val('');

    $("#checkboxIsStoped").prop("checked", false);
    $("#checkboxAllowConfirm").prop("checked", false);
    $("#checkboxShowCost").prop("checked", false);

    jQuery('#SelectContact').val('');
    $("#SelectContact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcontactoptions").remove();

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaNote').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaNote').val('');
    }    
    $('#inputhiddenKeeper').val('');
    $('#inputhiddenContactQID').val('');
 }


function InitKeepers() {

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
                Keepers_Qry('load');                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });    

}

