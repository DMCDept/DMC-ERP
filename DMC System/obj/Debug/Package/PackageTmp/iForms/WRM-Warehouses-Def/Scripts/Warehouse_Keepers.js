jQuery(window).ready(
    function () {
        InitWarehouse_Keeper();
    }
);

//Save
function Warehouse_Keepers_Save() {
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

    let WarehouseQID = jQuery('#SelectWarehouse').val();
    let KeeperQID = '';
    let event = '';

    if ($('#inputhiddenWarehouse_Keeper').val() === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        KeeperQID = jQuery('#SelectKeeper').val();
        argument.push(KeeperQID);//KeeperQID   1
        event = 'Insert';
    }
    else {
        argument.push(WarehouseQID);//WarehouseQID  0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        KeeperQID = $('#inputhiddenWarehouse_Keeper').val();
        argument.push(KeeperQID);//KeeperQID  2
        argument.push(KeeperQID);//KeeperQIDOld 3
        event = 'Update';
    }
    getWarehouseName(WarehouseQID);
    getKeeperNote(KeeperQID);

    var standardDiv = jQuery('#DataTabStandard');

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

    if ($('#inputhiddenWarehouse_Keeper').val() === '') {
        srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Upd";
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
                if ($('#inputhiddenWarehouse_Keeper').val() === '') ShowNewWarehouse_Keeper(response.d);
                else UpdateWarehouse_KeeperRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Warehouse keeper Saved Successfully!', "Success", "#divWarehouse_Keeper", "before");
                else AlertDissmissalText('Warehouse keeper Updated Successfully!', "Success", "#divWarehouse_Keeper", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });
}

function getWarehouseName(WarehouseQID) {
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
    argument.push(WarehouseQID);//iQID 
    argument.push('');//WarehouseQID 
    argument.push('');//TypeQID 
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//DegreeQID 
    argument.push('');//KeeperQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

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
                initWarehouseName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });
}

function initWarehouseName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["iQID"];
    var WarehouseQID_Name = row["Name"];

    $('#inputhiddenWarehouseName').val(WarehouseQID_Name); 
} 

function getKeeperNote(KeeperQID) {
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
    argument.push(KeeperQID);//iQID   
    argument.push('');//ContactQID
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
                initKeeperNote(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });


}

function initKeeperNote(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var KeeperQID = row["iQID"];
    var KeeperQID_Note = row["Note"];

    $('#inputhiddenKeeperNote').val(KeeperQID_Note);
}

function ShowNewWarehouse_Keeper(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var KeeperQID = row["KeeperQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var KeeperQID_Note = row["KeeperQID_Note"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + WarehouseQID + '-' + KeeperQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + KeeperQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + KeeperQID + '-KeeperQID_NoteField">' + KeeperQID_Note + '</td>';
                               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + KeeperQID + '" onclick="Warehouse_Keepers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + KeeperQID + '" onclick="Warehouse_Keepers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyWarehouse_Keeper').prepend(newrowdetails);

}
 
function UpdateWarehouse_KeeperRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var WarehouseQID = row[0];
    var KeeperQID = row[2];
    
    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenWarehouse_Keeper').val(KeeperQID);
    var UpdRow = jQuery('#' + WarehouseQID + '-' + KeeperQID + '-tr');

    var WarehouseQID_Name = $('#inputhiddenWarehouseName').val();
    var KeeperQID_Note = $('#inputhiddenKeeperNote').val();
    

    UpdRow.find('#' + WarehouseQID + '-' + KeeperQID + '-WarehouseQID_NameField').text(WarehouseQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + KeeperQID + '-KeeperQID_NoteField').text(KeeperQID_Note);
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

    var WarehouseQID = $('#inputhiddenWarehouse').val();
    var KeeperQID = $('#inputhiddenWarehouse_Keeper').val();

    var keysArgu = [WarehouseQID, KeeperQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Warehouse_Keepers]';
    langArgu.push(ObjectName);//KeeperQID

    let Keys = '';
    Keys = 'WarehouseQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNote = langDiv.find('#textareaNote').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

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
                if (SaveResponse.includes('0')) AlertDissmissalText('Warehouse Localizations Was Not Saved!', "Danger", "#divWarehouse_Keeper", "before");
                else AlertDissmissalText('Warehouse Localizations Saved Successfully!', "Success", "#divWarehouse_Keeper", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });
}

//Delete
function Warehouse_Keepers_Delete() {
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


    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let KeeperQID = $('#inputhiddenWarehouse_Keeper').val();


    argument.push(WarehouseQID);//WarehouseQID 
    argument.push(KeeperQID);//KeeperQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Del";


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
                $('#inputhiddenWarehouse_Keeper').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Warehouse, it is Already Used!', "Danger", "#divWarehouse_Keeper", "before");
                else {
                    Warehouse_Keepers_Qry('Search');
                    AlertDissmissalText('Warehouse Deleted Successfully!', "Warning", "#divWarehouse_Keeper", "before");
                }
              
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });

}

function DeleteWarehouse_Keeper(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let WarehouseQID = row["WarehouseQID"];
    let KeeperQID = row["KeeperQID"];
    $('#inputhiddenWarehouse').val(WarehouseQID);    
    $('#inputhiddenWarehouse_Keeper').val(KeeperQID);

}

//Qry
function Warehouse_Keepers_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Warehouse_KeepersLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//WarehouseQID 
    argument.push('');//KeeperQID 
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Qry";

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
                ShowWarehouse_KeeperResults(response.d);
                ShowWarehouse_Keeper(response.d);
                $("#Warehouse_KeepersLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });


}

function ShowWarehouse_KeeperResults(result) {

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
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowWarehouse_Keeper(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWarehouse_Keeper').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var KeeperQID = row["KeeperQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var KeeperQID_Note = row["KeeperQID_Note"];


        rowdetails += '<tr class="align-content-center" id="' + WarehouseQID + '-' + KeeperQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + KeeperQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + KeeperQID + '-KeeperQID_NoteField">' + KeeperQID_Note + '</td>';
        
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + KeeperQID + '" onclick="Warehouse_Keepers_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + KeeperQID + '" onclick="Warehouse_Keepers_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWarehouse_Keeper').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "after");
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
function Warehouse_Keepers_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let WarehouseQID = Argus[0];
    let KeeperQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(WarehouseQID);//WarehouseQID
    argument.push(KeeperQID);//KeeperQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Qry";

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
                    ViewWarehouse_Keeper(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteWarehouse_Keeper(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Keeper", "before");
            }
        });
}

function ViewWarehouse_Keeper(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var WarehouseQID = row["WarehouseQID"];
    var KeeperQID = row["KeeperQID"];
    var FromDate = row["FromDate"];
    var ToDate = row["ToDate"];
    var IsStoped = row["IsStoped"];
    var AllowConfirm = row["AllowConfirm"];
    var ShowCost = row["ShowCost"];
    var Note = row["Note"];
    var iAccountQID = row["iAccountQID"];
    var WarehouseQID_Name = row["WarehouseQID_Name"];
    var KeeperQID_Note = row["KeeperQID_Note"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenWarehouse_Keeper').val(KeeperQID);
    $('#inputhiddenWarehouseName').val(WarehouseQID_Name);
    $('#inputhiddenKeeperNote').val(KeeperQID_Note);
   
    //basictab   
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
   
    $("#inputFromDate").val(FromDate);
    $("#inputFromDate").on('dp.change', function (e) {
        $(this).val(Date);
    });

    $("#inputToDate").val(ToDate);
    $("#inputToDate").on('dp.change', function (e) {
        $(this).val(Date);
    });

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaNote').val(Note);
   
    //systemtab
    jQuery('#labelKeeperQID').text(KeeperQID);
    jQuery('#labelWarehouseQID').text(WarehouseQID);
    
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
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["WarehouseQID"];
    var WarehouseQID_Name = row["WarehouseQID_Name"];
    var KeeperQID = row["KeeperQID"];
    var KeeperQID_Note = row["KeeperQID_Note"];
            
           let warehouseoption = '<optgroup id="optgroupSelectedwarehouseoptions" label="Selected Warehouse">\n';
            warehouseoption += '<option value="' + WarehouseQID + '">' + WarehouseQID_Name + '</option>\n';
            warehouseoption += '</optgroup>';
              jQuery('#SelectWarehouse').prepend(warehouseoption);
            jQuery('#SelectWarehouse').val(WarehouseQID);
            $("#SelectWarehouse").select2().on('select2:select', function (evt) {
              $(this).attr("title", $(this).val());
            });

        
           let keeperoption = '<optgroup id="optgroupSelectedkeeperoptions" label="Selected Keeper">\n';
            keeperoption += '<option value="' + KeeperQID + '">' + KeeperQID_Note + '</option>\n';
              keeperoption += '</optgroup>';
             jQuery('#SelectKeeper').prepend(keeperoption);
            jQuery('#SelectKeeper').val(KeeperQID);
              $("#SelectKeeper").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
              });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Keeper", "before");
        return;
    }

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let KeeperQID = $('#inputhiddenWarehouse_Keeper').val();
    let ObjectName = '[iWrm].[Warehouse_Keepers]';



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
    jQuery('#inputFromDate').val('');
    jQuery('#inputToDate').val('');
    $("#checkboxIsStoped").prop("checked", false);
    $("#checkboxAllowConfirm").prop("checked", false);
    $("#checkboxShowCost").prop("checked", false);

    jQuery('#SelectWarehouse').val('');
    $("#SelectWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedwarehouseoptions").remove();

    jQuery('#SelectKeeper').val('');
    $("#SelectKeeper").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedkeeperoptions").remove();
    $("#optgroupkeeperoptions").remove();
    
    
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaNote').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaNote').val('');

    }
    $('#inputhiddenWarehouse_Keeper').val('');
}

//init
function InitWarehouse_Keeper() {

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
                Warehouse_Keepers_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

            //                case "ContactQID_iUID": result = true; break;
                //case "ContactQID_Name": result = true; break;