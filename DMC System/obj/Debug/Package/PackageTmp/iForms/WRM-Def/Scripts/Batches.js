jQuery(window).ready(
    function () {
        InitBatches();
    }
);

//Qry
function Batches_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#BatchLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push('');//iQID  
    argument.push('');//WarehouseQID
    argument.push('');//VendorQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    if (Keyword === "%%")
        Keyword = '';
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order
    argument.push('');//iAccount

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Qry";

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
                ShowBatchesResults(response.d);
                ShowBatches(response.d);
                $("#BatchLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });


}

function ShowBatchesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowBatches(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyBatches').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var iVID = row["iVID"];
        var Description = row["Description"];
        var ReceivingDate = row["ReceivingDate"];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var VendorQID = row["VendorQID"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iVIDField">' + iVID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ReceivingDateField">' + ReceivingDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Batches_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Batches_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyBatches').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divBatches", "before");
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
        AlertDissmissalText(cls, "#divBatches", "before");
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

//Save
function Batches_Save() {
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

    let iQID = $('#inputhiddenBatch').val();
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

    let iUID = '';
    if ($('#inputhiddenBatchiUID').val() !== '')
        iUID = $('#inputhiddenBatchiUID').val();
    else iUID = '';
    argument.push(iUID);//iUID    2

    let iVID = jQuery('#inputiVID').val();
    argument.push(iVID);//iVID    3

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4

    let ReceivingDate = jQuery('#inputReceivingDate').val();
    if (ReceivingDate !== undefined && ReceivingDate !== '') {
        $("inputReceivingDateLbl").removeClass(["d-none"]);
    }
    else {
        $("inputReceivingDateLbl").addClass(["d-none"]);
    }
    argument.push(ReceivingDate);//ReceivingDate     4

    let WarehouseQID = jQuery('#SelectWarehouse').val();
    if (WarehouseQID === "Load")
        WarehouseQID = '';
    argument.push(WarehouseQID);//WarehouseQID    6

    let VendorQID = jQuery('#SelectVendor').val();
    if (VendorQID === "Load")
        VendorQID = '';
    argument.push(VendorQID);//VendorQID    7


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Upd";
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
                if (iQID === '') ShowNewBatches(response.d);
                else { UpdateBatchRow(argument); }
                clearForm();
                $('.bs-addDef-modal-lg').modal('hide');
                if (event === 'Insert') AlertDissmissalText('Batch Saved Successfully!', "Success", "#divBatches", "before");
                else AlertDissmissalText('Batch Updated Successfully!', "Success", "#divBatches", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });
}

function Batches_Save_Continue() {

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

    let iQID = $('#inputhiddenBatch').val();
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

    let iUID = '';
    if ($('#inputhiddenBatchiUID').val() !== '')
        iUID = $('#inputhiddenBatchiUID').val();
    else iUID = '';
    argument.push(iUID);//iUID    2

    let iVID = jQuery('#inputiVID').val();
    argument.push(iVID);//iVID    3

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4

    let ReceivingDate = jQuery('#inputReceivingDate').val();
    if (ReceivingDate !== undefined && ReceivingDate !== '') {
        $("inputReceivingDateLbl").removeClass(["d-none"]);
    }
    else {
        $("inputReceivingDateLbl").addClass(["d-none"]);
    }
    argument.push(ReceivingDate);//ReceivingDate     4

    let WarehouseQID = jQuery('#SelectWarehouse').val();
    if (WarehouseQID === "Load")
        WarehouseQID = '';
    argument.push(WarehouseQID);//WarehouseQID    6

    let VendorQID = jQuery('#SelectVendor').val();
    if (VendorQID === "Load")
        VendorQID = '';
    argument.push(VendorQID);//VendorQID    7


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Upd";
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
                ViewBatches(response.d);
                Batch_Products_Qry();
                ViewSelectCommands(response.d);
                //viewTableLocalizations(response.d);
                if (iQID === '') ShowNewBatches(response.d);
                else { UpdateBatchRow(argument); }
                //$("#SelectWarehouse").attr("disabled", "true");
                if (event === 'Insert')
                    AlertDissmissalText('Batch Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else
                    AlertDissmissalText('Batch Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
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

    var iQID = $('#inputhiddenBatch').val();

    var langArgu = [];

    let ObjectName = '[iWrm].[Batches]';
    langArgu.push(ObjectName);//ObjectName

    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangDescription = langDiv.find('#textareaDescription').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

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
                if (SaveResponse.includes('0')) AlertDissmissalText("Batch Localizations Was Not Saved!", "Danger", "#divBatches", "before");
                else AlertDissmissalText("Batch Localizations Saved Successfully!", "Success", "#divBatches", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });
}

function ShowNewBatches(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var iVID = row["iVID"];
        var Description = row["Description"];
        var ReceivingDate = row["ReceivingDate"];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var VendorQID = row["VendorQID"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iVIDField">' + iVID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ReceivingDateField">' + ReceivingDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Batches_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Batches_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyBatches').prepend(newrowdetails);

}

function UpdateBatchRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenBatch').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let iVID = row[3];
    let Description = row[4];
    let ReceivingDate = row[5];
    let WarehouseQID = row[6];
    let VendorQID = row[7];
    let WarehouseQID_Name = $('#inputhiddenWarehouseQID_Name').val();

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-iVIDField').text(iVID);
    UpdRow.find('#' + iQID + '-DescriptionField').text(Description);
    UpdRow.find('#' + iQID + '-ReceivingDateField').text(ReceivingDate);
    UpdRow.find('#' + iQID + '-WarehouseQID_NameField').text(WarehouseQID_Name);

}

//Delete
function Batches_Delete() {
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

    let iQID = $('#inputhiddenBatch').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Del";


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
                $('#inputhiddenBatch').val('');
                //$('#inputhiddenWarehouse').val('');
                //$('#inputhiddenVendorQID').val('');
                // $('#inputhiddenProductQID').val('');
                // $('#inputhiddenBatchiUID').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText("Sorry You Cant Delete This Batch, it is Already Used!!", "Danger", "#divBatches", "before");
                else {
                    Batches_Qry('Search');
                    AlertDissmissalText("Batch Deleted Successfully!", "Warning", "#divBatches", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });

}

function DeleteBatch(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenBatch').val(iQID);

}

//View
function Batches_View(event, iQID) {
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
    argument.push('');//WarehouseQID
    argument.push('');//VendorQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccount


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Qry";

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
                    ViewBatches(response.d);
                    //$("#SelectWarehouse").attr("disabled", "true");
                    Batch_Products_Qry();
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteBatch(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });


}

function ViewBatches(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let iVID = row["iVID"];
    let Description = row["Description"];
    let ReceivingDate = row["ReceivingDate"];
    let WarehouseQID = row["WarehouseQID"];
    let VendorQID = row["VendorQID"];
    let iAccountQID = row["iAccountQID"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let VendorQID_Name = row["VendorQID_Name"];
    let BatID = row["BatID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    var standardDiv = jQuery('#DataTabStandard');

    let EmptyLbl = 'This Field Is Empty';

    $('#inputhiddenBatch').val(iQID);
    $('#inputhiddenBatchiUID').val(iUID);
    $('#inputiVID').val(iVID)
    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenWarehouseQID_Name').val(WarehouseQID_Name);
    $('#inputhiddenVendorQID_Name').val(VendorQID_Name);
    $('#inputhiddenVendorQID').val(VendorQID);

    $("#detailTab").removeClass(["disabled"]);

    //basictab
    standardDiv.find('#textareaDescription').val(Description);
    jQuery('#labeliUID').text(iUID);
    jQuery('#inputiVID').text(iVID);

    $("#inputReceivingDate").val(ReceivingDate);
    $("#inputReceivingDate").on('dp.change', function (e) {
        $(this).val(ReceivingDate);
    });
    $("#inputReceivingDateLbl").addClass(["d-none"]);


    //systemtab

    jQuery('#labeliQID').text(iQID);
    jQuery('#labelWarehouseQID').text(WarehouseQID);
    jQuery('#labelVendorQID').text(VendorQID);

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
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let WarehouseQID = row["WarehouseQID"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let VendorQID = row["VendorQID"];
    let VendorQID_Name = row["VendorQID_Name"];

    let warehouseoption = '<option id="selectedWarehouseOption" value="' + WarehouseQID + '"  disapled>' + WarehouseQID_Name + '</option>\n';
    jQuery('#SelectWarehouse').append(warehouseoption);
    jQuery('#SelectWarehouse').val(WarehouseQID);
    $("#SelectWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let vendoroption = '<option id="selectedVendorOption" value="' + VendorQID + '"  disapled>' + VendorQID_Name + '</option>\n';
    jQuery('#SelectVendor').append(vendoroption);
    jQuery('#SelectVendor').val(VendorQID);
    $("#SelectVendor").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }


    let BatchiQID = $('#inputhiddenBatch').val();
    let ObjectName = '[iWrm].[Batches]';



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


        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);

    }


}


//Details Actions 
// qry
function Batch_Products_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#BatchDetailsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    BatchQID = $('#inputhiddenBatch').val();
    argument.push(BatchQID);//BatchQID       
    argument.push('');//SID       
    argument.push('');//BarCode       
    argument.push('');//ProductQID    
    argument.push('');//CopySID       
    argument.push('');//UomQID       
    argument.push('');//PackageQID       
    argument.push('');//ExtensionQID       
    argument.push('');//ValueQID       
    argument.push('');//WarehouseQID       
    argument.push('');//VendorQID       
    argument.push('');//CountryQID
    argument.push('');//TransactionQID
    argument.push('');//DetailID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (Keyword === "%%")
        Keyword = '';
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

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
                ShowBatch_ProductsResults(response.d);
                ShowBatch_Products(response.d);
                $("#BatchDetailsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });


}

function ShowBatch_Products(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyBatchDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatch_Products", "before");
        return;
    }
    formLbl = "$('#detailFormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var BatchQID = row["BatchQID"];
        var SID = row["SID"];
        var ProductQID = row["ProductQID"];
        var ProductQID_Name = row["ProductQID_Name"];
        var Quantity = row["Quantity"];
        var Notes = row["Notes"];

        rowdetails += '<tr class="align-content-center"  id="' + BatchQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + BatchQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + BatchQID + '-' + SID + '-NotesField">' + Notes + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + BatchQID + '-' + SID + '-QuantityField">' + Quantity + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + BatchQID + ',' + SID + '" onclick="Batch_Products_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button id ="' + BatchQID + '-' + SID + '-delbtnDetail" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + BatchQID + ',' + SID + '" onclick="Batch_Products_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyBatchDetails').append(rowdetails);

}

function ShowBatch_ProductsResults(result) {

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

//save
function Batch_Products_Save() {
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

    let BatchQID = $('#inputhiddenBatch').val();
    let SID = $('#inputhiddenBatch_Product').val();
    let event = '';

    if (SID === '') {
        argument.push(BatchQID);//BatchQID   0
        argument.push('');//SID   1
        event = 'Insert';

    }
    else {
        argument.push(BatchQID);//BatchQID  0
        argument.push(BatchQID);//BatchQID 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }
    let BarCode = jQuery('#inputBarcode').val();
    argument.push(BarCode);//BarCode 4

    let ProductQID = jQuery('#SelectProduct').val();
    if (ProductQID === '')
        ProductQID = $('#inputhiddenProductQID').val();
    argument.push(ProductQID);//ProductQID 5
    GetProductName(ProductQID);

    argument.push(0);//Decimal 6   
    argument.push('');//CopySID  7
    argument.push('');//OriginNumber  8
    argument.push('');//UomQID 9
    argument.push(0);//UomQuantity 10
    argument.push('');//PackageQID 11
    argument.push(0);//PackageQuantity  12
    argument.push('');//ExtensionQID 13
    argument.push('');//ValueQID 14
    argument.push('');//ValueSeries 15
    let lotnumber = jQuery('#inputLotnumber').val();
    if (lotnumber !== undefined && lotnumber !== '') {
        $("#inputLotnumberLbl").removeClass(["d-none"]);
    }
    else {
        $("#inputLotnumberLbl").addClass(["d-none"]);
    }
    argument.push(lotnumber);//lot 16
    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 17
    argument.push(1);//Value1 18
    argument.push(1);//Value2 19
    argument.push(1);//Value3 20

    let WarehouseQID = jQuery('#inputhiddenWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID    21

    let VendorQID = jQuery('#inputhiddenVendorQID').val();
    argument.push(VendorQID);//VendorQID    22

    let CountryQID = jQuery('#SelectCountry').val();
    if (CountryQID === '')
        CountryQID = $('#inputhiddenCountryQID').val();
    argument.push(CountryQID);//CountryQID   23

    let ReceivingDate = jQuery('#inputReceivingDate').val();
    argument.push(ReceivingDate);//ReceivingDate     24

    let ProductionDate = jQuery('#inputProductionDate').val();
    if (ProductionDate !== undefined && ProductionDate !== '') {
        $("inputProductionDateLbl").removeClass(["d-none"]);
    }
    else {
        $("inputProductionDateLbl").addClass(["d-none"]);
    }
    argument.push(ProductionDate);//ProductionDate     25

    argument.push('');//LifeTimeDatepart      26
    argument.push('');//LifeTime              27

    let ExpiredDate = jQuery('#inputExpiredDate').val();
    if (ExpiredDate !== undefined && ExpiredDate !== '') {
        $("#inputExpiredDateLbl").removeClass(["d-none"]);
    }
    else {
        $("#inputExpiredDateLbl").addClass(["d-none"]);
    }
    argument.push(ExpiredDate);//ExpiredDate     28

    argument.push('');//TransactionQID 29
    argument.push('');//DetailID      30

    var standardDiv = jQuery('#DataTabStandarddetail');
    let Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes   31

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Upd";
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
                //saveDetailTableLocalizations(response.d);
                if (SID === '') ShowNewBatch_Products(response.d);
                else { UpdateProductRow(argument); }
                $('.bs-addDetail-modal-lg').modal('hide');
                clearDetailForm();
                if (event === 'Insert') AlertDissmissalText('Batch Product Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Batch Product Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function Batch_Products_Save_Continue() {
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

    let BatchQID = $('#inputhiddenBatch').val();
    let SID = $('#inputhiddenBatch_Product').val();
    let event = '';

    if (SID === '') {
        argument.push(BatchQID);//BatchQID   0
        argument.push('');//SID   1
        event = 'Insert';

    }
    else {
        argument.push(BatchQID);//BatchQID  0
        argument.push(BatchQID);//BatchQID 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }
    let BarCode = jQuery('#inputBarcode').val();
    argument.push(BarCode);//BarCode    4

    let ProductQID = jQuery('#SelectProduct').val();
    if (ProductQID === '')
        ProductQID = $('#inputhiddenProductQID').val();
    argument.push(ProductQID);//ProductQID 5
    GetProductName(ProductQID);

    argument.push(0);//Decimal 6
    argument.push('');//CopySID    7
    argument.push('');//OriginNumber  8
    argument.push('');//UomQID 9
    argument.push(0);//UomQuantity 10
    argument.push('');//PackageQID 11
    argument.push(0);//PackageQuantity  12
    argument.push('');//ExtensionQID 13
    argument.push('');//ValueQID 14
    argument.push('');//ValueSeries 15
    let lotnumber = jQuery('#inputLotnumber').val();
    if (lotnumber !== undefined && lotnumber !== '') {
        $("inputLotnumberLbl").removeClass(["d-none"]);
    }
    else {
        $("inputLotnumberLbl").addClass(["d-none"]);
    }
    argument.push(lotnumber);//lot 15

    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 16

    argument.push(1);//Value1 17
    argument.push(1);//Value2 18
    argument.push(1);//Value3 19

    let WarehouseQID = jQuery('#SelectWarehouse').val();
    if (WarehouseQID === '')
        WarehouseQID = $('#inputhiddenWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID   20

    let VendorQID = jQuery('#SelectVendor').val();
    if (VendorQID === '')
        VendorQID = $('#inputhiddenVendorQID').val();
    argument.push(VendorQID);//VendorQID  21

    let CountryQID = jQuery('#SelectCountry').val();
    if (CountryQID === '')
        CountryQID = $('#inputhiddenCountryQID').val();
    argument.push(CountryQID);//CountryQID   22

    let ReceivingDate = jQuery('#inputReceivingDate').val();
    argument.push(ReceivingDate);//ReceivingDate     23

    let ProductionDate = jQuery('#inputProductionDate').val();
    argument.push(ProductionDate);//ProductionDate     24   

    argument.push('');//LifeTimeDatepart      25
    argument.push('');//LifeTime              26

    let ExpiredDate = jQuery('#inputExpiredDate').val();
    argument.push(ExpiredDate);//ProductionDate          27

    argument.push('');//TransactionQID 28
    argument.push('');//DetailID      29

    var standardDiv = jQuery('#DataTabStandarddetail');

    let Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes   30

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Upd";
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
                //saveDetailTableLocalizations(response.d);
                ViewBatch_Products(response.d);
                ViewDetailSelectCommands(response.d);
                if (SID === '') ShowNewBatch_Products(response.d);
                else { UpdateProductRow(argument); }
                if (event === 'Insert') AlertDissmissalText('Batch Product Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Batch Product Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function Batch_Products_Save_New() {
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

    let BatchQID = $('#inputhiddenBatch').val();
    let SID = $('#inputhiddenBatch_Product').val();
    let event = '';

    if (SID === '') {
        argument.push(BatchQID);//BatchQID   0
        argument.push('');//SID   1
        event = 'Insert';

    }
    else {
        argument.push(BatchQID);//BatchQID  0
        argument.push(BatchQID);//BatchQID 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }

    let BarCode = jQuery('#inputBarcode').val();
    argument.push(BarCode);//BarCode  4

    let ProductQID = jQuery('#SelectProduct').val();
    if (ProductQID === '')
        ProductQID = $('#inputhiddenProductQID').val();
    argument.push(ProductQID);//ProductQID 5
    GetProductName(ProductQID);

    argument.push(0);//Decimal 6   
    argument.push('');//CopySID  7
    argument.push('');//OriginNumber  8
    argument.push('');//UomQID 9
    argument.push(0);//UomQuantity 10
    argument.push('');//PackageQID 11
    argument.push(0);//PackageQuantity  12
    argument.push('');//ExtensionQID 13
    argument.push('');//ValueQID 14
    argument.push('');//ValueSeries 15
    let lotnumber = jQuery('#inputLotnumber').val();
    if (lotnumber !== undefined && lotnumber !== '') {
        $("inputLotnumberLbl").removeClass(["d-none"]);
    }
    else {
        $("inputLotnumberLbl").addClass(["d-none"]);
    }
    argument.push(lotnumber);//lot 16
    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 17
    argument.push(1);//Value1 18
    argument.push(1);//Value2 19
    argument.push(1);//Value3 20

    let WarehouseQID = jQuery('#inputhiddenWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID    21

    let VendorQID = jQuery('#inputhiddenVendorQID').val();
    argument.push(VendorQID);//VendorQID    22

    let CountryQID = jQuery('#SelectCountry').val();
    if (CountryQID === '')
        CountryQID = $('#inputhiddenCountryQID').val();
    argument.push(CountryQID);//CountryQID   23

    let ReceivingDate = jQuery('#inputReceivingDate').val();
    argument.push(ReceivingDate);//ReceivingDate     24

    let ProductionDate = jQuery('#inputProductionDate').val();
    if (ProductionDate !== undefined && ProductionDate !== '') {
        $("inputProductionDateLbl").removeClass(["d-none"]);
    }
    else {
        $("inputProductionDateLbl").addClass(["d-none"]);
    }
    argument.push(ProductionDate);//ProductionDate     25

    argument.push('');//LifeTimeDatepart      26
    argument.push('');//LifeTime              27

    let ExpiredDate = jQuery('#inputExpiredDate').val();
    if (ExpiredDate !== undefined && ExpiredDate !== '') {
        $("inputExpiredDateLbl").removeClass(["d-none"]);
    }
    else {
        $("inputExpiredDateLbl").addClass(["d-none"]);
    }
    argument.push(ExpiredDate);//ExpiredDate     28

    argument.push('');//TransactionQID 29
    argument.push('');//DetailID      30

    var standardDiv = jQuery('#DataTabStandarddetail');
    let Notes = standardDiv.find('#textareaNotes').val();
    argument.push(Notes);//Notes   31

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Upd";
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
                //saveDetailTableLocalizations(response.d);
                if (SID === '') ShowNewBatch_Products(response.d);
                else { UpdateProductRow(argument); }
                clearDetailForm();
                if (event === 'Insert') AlertDissmissalText('Batch Product Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Batch Product Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function GetProductName(iQID) {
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
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "before");
            }
        });


}

function initProductName(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#addDefModal-tabs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let Name = row["Name"];

    $('#inputhiddenProduct').val(Name);

}

function saveDetailTableLocalizations(result) {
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

    let BatchQID = $('#inputhiddenBatch').val();
    let SID = $('#inputhiddenBatch_Product').val();

    var keysArgu = [BatchQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Batch_Products]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'Key1St=' + Key1St + '|' + null + '|' + null + '|' + Key4Th;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        let NodeName = LangRows[il];

        let langDiv = jQuery('#' + NodeName.toLowerCase() + 'DetailDataTab');
        let LangNotes = langDiv.find('#textareaNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Batch Product Localizations Was Not Saved!', "Danger", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Batch Product Localizations Saved Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function ShowNewBatch_Products(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    var rownumber = '*';

    var newrowdetailDetails = '';

    formLbl = "$('#detailFormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];


        let BatchQID = row["BatchQID"];
        let SID = row["SID"];
        let ProductQID = row["ProductQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let Quantity = row["Quantity"];
        let Notes = row["Notes"];

        newrowdetailDetails += '<tr class="align-content-center bg-success text-white"  id="' + BatchQID + '-' + SID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetailDetails += '<td class="align-middle" id ="' + BatchQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + BatchQID + '-' + SID + '-NotesField">' + Notes + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + BatchQID + '-' + SID + '-QuantityField">' + Quantity + '</td>';

        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + BatchQID + ',' + SID + '" onclick="Batch_Products_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetailDetails += '<button id ="' + BatchQID + '-' + SID + '-delbtnDetail" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + BatchQID + ',' + SID + '" onclick="Batch_Products_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row

        newrowdetailDetails += '</td>';
        newrowdetailDetails += '</tr>';

    }

    $('#tbodyBatchDetails').prepend(newrowdetailDetails);

}

function UpdateProductRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var BatchQID = row[0];
    var SID = row[2];

    $('#inputhiddenBatch').val(BatchQID);
    $('#inputhiddenBatch_Product').val(SID);
    var UpdRow = jQuery('#' + BatchQID + '-' + SID + '-tr');

    var ProductQID = row[5];
    var ProductQID_Name = $('#inputhiddenProduct').val();
    var Quantity = row[16];
    var Notes = row[30];

    UpdRow.find('#' + BatchQID + '-' + SID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + BatchQID + '-' + SID + '-QuantityField').text(Quantity);
    UpdRow.find('#' + BatchQID + '-' + SID + '-NotesField').text(Notes);

}

//delete
function BatchProduts_Delete() {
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

    let BatchQID = $('#inputhiddenBatch').val();
    let SID = $('#inputhiddenBatch_Product').val();

    argument.push(BatchQID);//BatchQID     
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Del";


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
                jQuery('#' + BatchQID + '-' + SID + '-tr').remove();
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Batch Product, it is Already Used!', "Danger", "#addDefModal-tabs", "after");
                else {
                    Batch_Products_Qry();
                    AlertDissmissalText('Batch Product Deleted Successfully!', "Warning", "#addDefModal-tabs", "after");
                }
                $('#inputhiddenBatch_Product').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });

}

function DeleteBatch_Product(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var BatchQID = row["BatchQID"];
    $('#inputhiddenBatch').val(BatchQID);
    var SID = row["SID"];
    $('#inputhiddenBatch_Product').val(SID);

}

//view 
function Batch_Products_View(event, Argu) {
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

    var Argus = Argu.split(',', 2);
    let BatchQID = Argus[0];
    let SID = Argus[1];

    //BatchQID = $('#inputhiddenBatch').val();
    argument.push(BatchQID);//BatchQID       
    argument.push(SID);//SID       
    argument.push('');//BarCode       
    argument.push('');//ProductQID    
    argument.push('');//CopySID       
    argument.push('');//UomQID       
    argument.push('');//PackageQID       
    argument.push('');//ExtensionQID       
    argument.push('');//ValueQID 
    argument.push('');//WarehouseQID 
    argument.push('');//VendorQID 
    argument.push('');//CountryQID 
    argument.push('');//TransactionQID 
    argument.push('');//DetailID    
    let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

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
                    ViewBatch_Products(response.d);
                    ViewDetailSelectCommands(response.d);
                    //viewDetailTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteBatch_Product(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });


}

function ViewBatch_Products(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let EmptyLbl = 'This Field Is Empty';
    var standardDetailDiv = jQuery('#DataTabStandarddetail');


    let BatchQID = row["BatchQID"];
    let SID = row["SID"];
    let BarCode = row["BarCode"];
    let ProductQID = row["ProductQID"];
    let Decimal = row["Decimal"];
    let CopySID = row["CopySID"];
    let OriginNumber = row["OriginNumber"];
    let UomQID = row["UomQID"];
    let UomQuantity = row["UomQuantity"];
    let PackageQID = row["PackageQID"];
    let PackageQuantity = row["PackageQuantity"];
    let ExtensionQID = row["ExtensionQID"];
    let ValueQID = row["ValueQID"];
    let ValueSeries = row["ValueSeries"];
    let Quantity = row["Quantity"];
    var res = Quantity.replace(",", "");
    var V = parseFloat(res);
    let Value1 = row["Value1"];
    let Value2 = row["Value2"];
    let Value3 = row["Value3"];
    let TotalQuantity = row["TotalQuantity"];
    let WarehouseQID = row["WarehouseQID"];
    let VendorQID = row["VendorQID"];
    let CountryQID = row["CountryQID"];
    let ReceivingDate = row["ReceivingDate"];
    let ProductionDate = row["ProductionDate"];
    let LifeTimeDatepart = row["LifeTimeDatepart"];
    let LifeTime = row["LifeTime"];
    let ExpiredDate = row["ExpiredDate"];
    let TransactionQID = row["TransactionQID"];
    let DetailID = row["DetailID"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let BatchQID_Description = row["BatchQID_Description"];
    let TransactionQID_Description = row["TransactionQID_Description"];
    let DetailID_Notes = row["DetailID_Notes"];
    let ProductQID_Name = row["ProductQID_Name"];
    let ExtensionQID_Name = row["ExtensionQID_Name"];
    let ValueQID_Name = row["ValueQID_Name"];
    let CopySID_OriginNumber = row["CopySID_OriginNumber"];
    let UomQID_Name = row["UomQID_Name"];
    let PackageQID_Name = row["PackageQID_Name"];
    let VendorQID_Name = row["VendorQID_Name"];
    let CountryQID_Name = row["CountryQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let BarCode_BarCode = row["BarCode_BarCode"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let Lot = row["Lot"];

    $('#inputhiddenBatch').val(BatchQID);
    $('#inputhiddenBatch_Product').val(SID);
    $('#inputhiddenProduct').val(ProductQID_Name);
    $('#inputhiddenProductQID').val(ProductQID);
    $('#inputhiddenCountryQID').val(CountryQID);
    $('#inputhiddenCountryName').val(CountryQID_Name);
    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenVendorQID').val(VendorQID);
    $('#inputBarcode').val(BarCode);

    $('#inputQuantity').val(V);

    standardDetailDiv.find('#textareaNotes').val(Notes);


    $("#inputProductionDate").val(ProductionDate);
    $("#inputProductionDate").on('dp.change', function (e) {
        $(this).val(ProductionDate);
    });
    $("#inputProductionDateLbl").addClass(["d-none"]);


    $('#inputLotnumber').val(Lot);
    $("#inputLotnumber").on('dp.change', function (e) {
        $(this).val(Lot);
    });
    $("#inputLotnumberLbl").addClass(["d-none"]);

    $("#inputExpiredDate").val(ExpiredDate);
    $("#inputExpiredDate").on('dp.change', function (e) {
        $(this).val(ExpiredDate);
    });
    $("#inputExpiredDateLbl").addClass(["d-none"]);


    jQuery('#labelSIDdetail').text(SID);
    jQuery('#labelProductQIDdetail').text(ProductQID);
    jQuery('#labelWarehouseQIDdetail').text(WarehouseQID);
    jQuery('#labelVendorQIDdetail').text(VendorQID);
    jQuery('#labelCountryQIDdetail').text(CountryQID);


    if (UomQID === '')
        jQuery('#labelUomQIDdetail').text(EmptyLbl);
    if (PackageQID === '')
        jQuery('#labelPackageQIDdetail').text(EmptyLbl);
    if (WarehouseQID === '')
        jQuery('#labelWarehouseQIDdetail').text(EmptyLbl);
    if (VendorQID === '')
        jQuery('#labelVendorQIDdetail').text(EmptyLbl);
    if (CountryQID === '')
        jQuery('#labelCountryQIDdetail').text(EmptyLbl);
    if (TransactionQID === '')
        jQuery('#labelTransactionQIDdetail').text(EmptyLbl);
    if (ValueQID === '')
        jQuery('#labelValueQIDdetail').text(EmptyLbl);
    if (ExtensionQID === '')
        jQuery('#labelExtensionQIDdetail').text(EmptyLbl);


}

function ViewDetailSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let CountryQID = row["CountryQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let CountryQID_Name = row["CountryQID_Name"];



    let productoption = '<option id="selectedProductOption" value="' + ProductQID + '" disapled>' + ProductQID_Name + '</option>\n';
    jQuery('#SelectProduct').append(productoption);
    jQuery('#SelectProduct').val(ProductQID);
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let countryoption = '<option id="selectedCountryOption" value="' + CountryQID + '" disapled>' + CountryQID_Name + '</option>\n';
    jQuery('#SelectCountry').append(countryoption);
    jQuery('#SelectCountry').val(CountryQID);
    $("#SelectCountry").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


}

function viewDetailTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
        return;
    }


    let BatchiQID = $('#inputhiddenBatch').val();
    let ObjectName = '[iWrm].[Batch_Products]';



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

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DetailDataTab');


        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);

    }


}


//inhertance

//main select Commands
//WarehouseQID
function selectWarehouseCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let warehouse = jQuery('#SelectWarehouse').val();

    if (warehouse !== 'Load') {
        return;
    }

    jQuery('#loadWarehouseOption').remove();

    jQuery('#loadWarehouse').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//WarehouseQID
    argument.push('');//TypeQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DegreeQID
    argument.push('');//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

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
                initWarehouseCommands(response.d);
                jQuery('#loadWarehouse').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectWarehouse", "before");
            }
        });


}

function initWarehouseCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectWarehouse", "before");
        return;
    }

    let warehouseoption = '<optgroup id="optgroupwarehouseoptions" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let WarehouseName = row["Name"];
        warehouseoption += '<option value="' + iQID + '">' + WarehouseName + '</option>\n';
    }
    warehouseoption += '</optgroup>';
    jQuery('#SelectWarehouse').append(warehouseoption);
}

//Clear
function clearForm() {
    $("#detailTab").addClass(["disabled"]);
    $("#inputReceivingDateLbl").removeClass(["d-none"]);
    jQuery('#inputiVID').val('');

    $("#SelectVendor").val($("#SelectVendor option:first").val());
    $("#SelectVendor").trigger('change');
    jQuery('#selectedVendorOption').remove();

    $("#SelectWarehouse").val($("#SelectWarehouse option:first").val());
    $("#SelectWarehouse").trigger('change');
    jQuery('#selectedWarehouseOption').remove();

    $('#labeliUID').text('iUID');
   
    jQuery('#inputReceivingDate').val('');

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaDescription').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#textareaDescription').val('');
    }


    $('#inputhiddenBatch').val('');
}

function clearDetailForm() {
    $("#inputExpiredDateLbl").removeClass(["d-none"]);
    $("#inputProductionDateLbl").removeClass(["d-none"]);
    $('#inputExpiredDate').val('');
    $('#inputProductionDate').val('');
    $('#inputQuantity').val(1);
   

    var standardDetailDiv = jQuery('#DataTabStandarddetail');
    standardDetailDiv.find('#textareaNotes').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DetailDataTab');
        langDiv.find('#textareaNotes').val('');
    }

    $("#SelectProduct").val($("#SelectProduct option:first").val());
    $("#SelectProduct").trigger('change');
    jQuery('#selectedProductOption').remove();

    $("#SelectCountry").val($("#SelectCountry option:first").val());
    $("#SelectCountry").trigger('change');
    jQuery('#selectedCountryOption').remove();

    $("#inputLotnumberLbl").removeClass(["d-none"]);
    $('#inputLotnumber').val('');


    $('#inputhiddenBatch_Product').val('');

}


//init
function InitBatches() {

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
                Batches_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}