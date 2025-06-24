jQuery(window).ready(
    function () {
        InitTransactions();
        $('#SelectGrantee').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#SelectWarehouse').select2({
            dropdownParent: $('#exampleModal')
        });


        $('#SelectImpactQID').select2({
            dropdownParent: $('#exampleModal')
        });

    }
);

//Qry
function Transactions_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID

    argument.push('');//iQID       
    argument.push('');//RepQID
    let GranteeQID = jQuery('#FilterByGranteeQID').val();
    argument.push(GranteeQID);//ImpactQID
    argument.push('');//ImpactWarehouseQID

    let ImpactQID = jQuery('#FilterByImpactQID').val();
    argument.push(ImpactQID);//ImpactQID

    argument.push('');//BatchQID

    let KeeperQID = jQuery('#FilterByKeeper').val();

    if (jQuery('#FilterByKeeper').val() === 'ALL') {
        KeeperQID = 'all';
    }
    argument.push(KeeperQID);//KeeperQID
    argument.push('');//ConfirmKeeperQID


    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    let Where = '';

    let CurrentDatefrom = $('#inputDatefromfilter').val();//Datefrom
    let CurrentDateTo = $('#inputDateTofilter').val();//DateTo
    if (CurrentDatefrom !== null && CurrentDatefrom !== 'undefined' && CurrentDatefrom !== '' && CurrentDatefrom !== "undefined--undefined") {
        if (Where !== '')
            Where += ' AND CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
        else
            Where = 'CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
    }
    if (CurrentDateTo !== null && CurrentDateTo !== 'undefined' && CurrentDateTo !== '' && CurrentDateTo !== "undefined--undefined") {
        if (Where !== '')
            Where += ' AND CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
        else
            Where = 'CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
    }

    let Confirmation = jQuery('#FilterByConfirmation').val();
    if (Confirmation !== null && Confirmation !== undefined && Confirmation !== '') {
        if (Where !== '')
            Where += ' AND IsConfirmed = \'' + Confirmation + '\'';
        else
            Where = 'IsConfirmed = \'' + Confirmation + '\'';
    }

    let ProductQID = jQuery('#FilterByProduct').val();
    if (ProductQID !== null && ProductQID !== undefined && ProductQID !== '') {
        if (Where !== '')
            Where += "AND [iQID] in (select TransactionQID from [iWrm].[Transaction_Products] Where ProductQID ='" + ProductQID + "')";
        else
            Where = "[iQID] in (select TransactionQID from [iWrm].[Transaction_Products] Where ProductQID ='" + ProductQID + "')";
    }

    if (Where !== '' && Where !== undefined && Where !== 'undefined')
        argument.push(Where);
    else
        argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    if (Keyword !== '' || Keyword !== undefined || Keyword !== 'undefined') Keyword = '%' + Keyword + '%';
    else Keyword = '';
    argument.push(Keyword);//Keyword
    argument.push('ORDER BY [DateTime] DESC');//Order


    let CurrentKeeperQID = $('#inputhiddenKeeper').val();
    argument.push(CurrentKeeperQID);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
   

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;

    
        var srv = "";
        if (!includeClosedTransactions) {
            srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry";
        }
        else { 
            srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry_Closed";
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
                ShowTransactionsResults(response.d);
                ShowTransactions(response.d);
                // transactionPrint(WarehouseQID, iQID);
                $("#TransactionLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}

//filterKeeperQID
function GetCurrentKeeper() {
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
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_CurrentKeepers_Qry";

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
                GetKeeperQID(response.d);
                let KeeperLbl = jQuery('#CurrentKeeperLbl').html();
                if (KeeperLbl.includes('Loading...'))
                    return;
                ShowLanguage(response.d);
                ShowLanguageDetail(response.d);
                filterWarehouseCommands();
                filterImpactCommands();
                filterKeeperCommands();
                filterProductCommands();
                filterGranteeCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

function GetKeeperQID(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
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
        var iAccountQID = row["iAccountQID"];

        $('#inputhiddeniAccountQID').val(iAccountQID);

        let keeper = $('#inputhiddenKeeper').val();

        if (keeper === '')
            $('#inputhiddenKeeper').val(iQID);

        jQuery('#labelKeeperQID').text(iQID);
        jQuery('#CurrentKeeperLbl').text(ContactQID_Name);
    }
}

function ShowTransactionsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowTransactions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactions').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var DateTime = row["DateTime"];
        var ImpactWarehouseQID = row["ImpactWarehouseQID"];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
        var ImpactQID_Name = row["ImpactQID_Name"];
        var Description = row["Description"];
        var IsConfirmed = row["IsConfirmed"];
        var GranteeQID_Name = row["GranteeQID_Name"]


        rowdetails += '<tr class="align-content-center" id="' + WarehouseQID + '-' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField">' + ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + ImpactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + GranteeQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + iQID + '" onclick="Transactions_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + iQID + '" onclick="Transactions_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '<a href="/WRM/Transactions_Print/' + WarehouseQID + '/' + iQID + '/' + $("#checkboxClosedTransactions").is(':checked') + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactions').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divTransactions", "before");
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
        AlertDissmissalText(cls, "#divTransactions", "before");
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
function Transactions_Save() {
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
    let iQID = $('#inputhiddenTransaction').val();
    let event = '';

    if (iQID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push('');//iQID   1
        event = 'Insert';
    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');


    let iUID = '';
    if ($('#inputhiddenTransactionID').val() !== '')
        iUID = $('#inputhiddenTransactionID').val();
    else iUID = '';
    argument.push(iUID);//iUID    4

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     5

    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    if (DateTime === ' ')
        DateTime = '';
    argument.push(DateTime);//DateTime     6

    let ReserveEndDateTime = jQuery('#inputReserveEndDateTime').val() + ' ' + jQuery('#inputReserveEndTime').val();
    if (ReserveEndDateTime === ' ')
        ReserveEndDateTime = '';
    argument.push(ReserveEndDateTime);//ReserveEndDateTime     7

    let RepQID = $('#inputhiddenRep').val();
    /* if ($('#inputhiddenRep').val() === undefined) { RepQID = '';}*/
    argument.push(RepQID);//RepQID    8

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load") {
        GranteeQID = '';
    }
    argument.push(GranteeQID);//GranteeQID    9

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    let Impact = $('#inputhiddenImpact').val();
    let Impactwarehousecheck = $('#ImpactWarehouseException').val();
    if (Impactwarehousecheck === true || Impactwarehousecheck === 'true') {
        ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    }
    else if (Impact !== 'ES0' && Impact !== 'FU0' && event !== 'Update') {
        ImpactWarehouseQID = jQuery('#SelectWarehouse').val();

    }
    else ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    //if (ImpactWarehouseQID === '') {
    //    ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    //}
    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID    10

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    argument.push(ImpactQID);//ImpactQID    11

    //let Impact = $('#inputhiddenImpact').val();
    if (Impact === '' && Impact === undefined) { Impact = ''; }
    argument.push(Impact);//Impact     12

    let ExtraCost = '';
    if ($("#labelExtraCost").hasClass("text-success"))
        ExtraCost = true;
    else
        ExtraCost = false;
    argument.push(ExtraCost);//ExtraCost    13

    let UnitCost = '';
    if ($("#labelUnitCost").hasClass("text-success"))
        UnitCost = true;
    else
        UnitCost = false;
    argument.push(UnitCost);//UnitCost    14

    let ChangeDateTime = '';
    //if ($("#labelUnitCost").hasClass("text-success"))
    if ($("#labelChangeDateTime").hasClass("text-success"))
        ChangeDateTime = true;
    else
        ChangeDateTime = false;
    argument.push(ChangeDateTime);//ChangeDateTime    15

    let Batch = jQuery('#SelectBatch').val();
    let BatchQIDSplit = Batch.split(',');
    let BatchQID = BatchQIDSplit[0];

    if (BatchQID === "Select Batch")
        BatchQID = '';
    argument.push(BatchQID);//BatchQID     16

    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID     17

    argument.push(false);//IsConfirmed    18


    argument.push('');//ConfirmKeeperQID     19

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    20

    let IsClosed = false;
    //if ($("#text-dark").hasClass("text-danger"))
    if ($("#labelIsClosed").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    21

    let ReferenceModule = $('#inputReferenceModule').val();//ReferenceModule
    if (ReferenceModule === null || ReferenceModule === "undefined")
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (ReferenceID === null || ReferenceID === "undefined")
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (ReferenceDate === null || ReferenceDate === "undefined")
        argument.push('');
    else
        argument.push(ReferenceDate);////ReferenceDate

    let SourceWarehouseQID = $('#inputhiddenSourceWarehouseQID').val();//SourceWarehouseQID
    if (SourceWarehouseQID === null || SourceWarehouseQID === "undefined")
        argument.push('');
    else
        argument.push(SourceWarehouseQID);////SourceWarehouseQID

    let SourceQID = $('#inputhiddenSourceQID').val();//SourceQID
    if (SourceQID === null || SourceQID === "undefined")
        argument.push('');
    else
        argument.push(SourceQID);////SourceQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Upd";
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
                if (iQID === '') ShowNewTransactions(response.d);
                else { UpdateTransactionRow(argument); }
                clearForm();
                $('.bs-addDef-modal-lg').modal('hide');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

function Transactions_Save_Continue() {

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
    let iQID = $('#inputhiddenTransaction').val();
    let event = '';

    if (iQID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push('');//iQID   1
        event = 'Insert';
    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');


    let iUID = '';
    if ($('#inputhiddenTransactionID').val() !== '')
        iUID = $('#inputhiddenTransactionID').val();
    else iUID = '';
    argument.push(iUID);//iUID    4

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     5

    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    if (DateTime === ' ')
        DateTime = '';
    argument.push(DateTime);//DateTime     6

    let ReserveEndDateTime = jQuery('#inputReserveEndDateTime').val() + ' ' + jQuery('#inputReserveEndTime').val();
    if (ReserveEndDateTime === ' ')
        ReserveEndDateTime = '';
    argument.push(ReserveEndDateTime);//ReserveEndDateTime     7

    let RepQID = $('#inputhiddenRep').val();
    /* if ($('#inputhiddenRep').val() === undefined) { RepQID = '';}*/
    argument.push(RepQID);//RepQID    8

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load") {
        GranteeQID = '';
    }
    argument.push(GranteeQID);//GranteeQID    9

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    let Impact = $('#inputhiddenImpact').val();
    let Impactwarehousecheck = $('#ImpactWarehouseException').val();
    if (Impactwarehousecheck === true || Impactwarehousecheck === 'true')  {
        ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    }
    else if (Impact !== 'ES0' && Impact !== 'FU0' && event !== 'Update') {
        ImpactWarehouseQID = jQuery('#SelectWarehouse').val();

    }
    else ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();

    //if (event = Insert)
    //if (ImpactWarehouseQID === '') {
    //    ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    //}
    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID    10

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    argument.push(ImpactQID);//ImpactQID    11

    //let Impact = $('#inputhiddenImpact').val();
    if (Impact === '' && Impact === undefined) { Impact = ''; }
    argument.push(Impact);//Impact     12

    let ExtraCost = '';
    if ($("#labelExtraCost").hasClass("text-success"))
        ExtraCost = true;
    else
        ExtraCost = false;
    argument.push(ExtraCost);//ExtraCost    13

    let UnitCost = '';
    if ($("#labelUnitCost").hasClass("text-success"))
        UnitCost = true;
    else
        UnitCost = false;
    argument.push(UnitCost);//UnitCost    14

    let ChangeDateTime = '';
    //if ($("#labelUnitCost").hasClass("text-success"))
    if ($("#labelChangeDateTime").hasClass("text-success"))
        ChangeDateTime = true;
    else
        ChangeDateTime = false;
    argument.push(ChangeDateTime);//ChangeDateTime    15

    let Batch = jQuery('#SelectBatch').val();
    let BatchQIDSplit = Batch.split(',');
    let BatchQID = BatchQIDSplit[0];

    if (BatchQID === "Select Batch")
        BatchQID = '';
    argument.push(BatchQID);//BatchQID     16

    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID     17

    argument.push(false);//IsConfirmed    18


    argument.push('');//ConfirmKeeperQID     19

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    20

    let IsClosed = false;
    //if ($("#text-dark").hasClass("text-danger"))
    if ($("#labelIsClosed").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    21

    let ReferenceModule = $('#inputReferenceModule').val();//ReferenceModule
    if (ReferenceModule === null || ReferenceModule === "undefined")
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (ReferenceID === null || ReferenceID === "undefined")
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (ReferenceDate === null || ReferenceDate === "undefined")
        argument.push('');
    else
        argument.push(ReferenceDate);////ReferenceDate

    let SourceWarehouseQID = $('#inputhiddenSourceWarehouseQID').val();//SourceWarehouseQID
    if (SourceWarehouseQID === null || SourceWarehouseQID === "undefined")
        argument.push('');
    else
        argument.push(SourceWarehouseQID);////SourceWarehouseQID

    let SourceQID = $('#inputhiddenSourceQID').val();//SourceQID
    if (SourceQID === null || SourceQID === "undefined")
        argument.push('');
    else
        argument.push(SourceQID);////SourceQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Upd";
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
                ViewTransactions(response.d);
                TransactionProducts_Qry();
                ViewSelectCommands(response.d);
                //viewTableLocalizations(response.d);
                if (iQID === '') ShowNewTransactions(response.d);
                else { UpdateTransactionRow(argument); }
                $("#SelectWarehouse").attr("disabled", "true");
                $("#SelectImpactQID").attr("disabled", "true");
                //$("#SelectImpactWarehouse").attr("disabled", "true");
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "before");
            }
        });
}

function Transactions_Save_New() {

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
    let iQID = $('#inputhiddenTransaction').val();
    let event = '';

    if (iQID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push('');//iQID   1
        event = 'Insert';
    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');


    let iUID = '';
    if ($('#inputhiddenTransactionID').val() !== '')
        iUID = $('#inputhiddenTransactionID').val();
    else iUID = '';
    argument.push(iUID);//iUID    4

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     5

    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    if (DateTime === ' ')
        DateTime = '';
    argument.push(DateTime);//DateTime     6

    let ReserveEndDateTime = jQuery('#inputReserveEndDateTime').val() + ' ' + jQuery('#inputReserveEndTime').val();
    if (ReserveEndDateTime === ' ')
        ReserveEndDateTime = '';
    argument.push(ReserveEndDateTime);//ReserveEndDateTime     7

    let RepQID = $('#inputhiddenRep').val();
    /* if ($('#inputhiddenRep').val() === undefined) { RepQID = '';}*/
    argument.push(RepQID);//RepQID    8

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load") {
        GranteeQID = '';
    }
    argument.push(GranteeQID);//GranteeQID    9

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    let Impact = $('#inputhiddenImpact').val();
    let Impactwarehousecheck = $('#ImpactWarehouseException').val();
    if (Impactwarehousecheck === true || Impactwarehousecheck === 'true') {
        ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    }
    else if (Impact !== 'ES0' && Impact !== 'FU0') {
        ImpactWarehouseQID = jQuery('#SelectWarehouse').val();

    }
    else ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID    10

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    argument.push(ImpactQID);//ImpactQID    11

    //let Impact = $('#inputhiddenImpact').val();
    if (Impact === '' && Impact === undefined) { Impact = ''; }
    argument.push(Impact);//Impact     12

    let ExtraCost = '';
    if ($("#labelExtraCost").hasClass("text-success"))
        ExtraCost = true;
    else
        ExtraCost = false;
    argument.push(ExtraCost);//ExtraCost    13

    let UnitCost = '';
    if ($("#labelUnitCost").hasClass("text-success"))
        UnitCost = true;
    else
        UnitCost = false;
    argument.push(UnitCost);//UnitCost    14

    let ChangeDateTime = '';
    //if ($("#labelUnitCost").hasClass("text-success"))
    if ($("#labelChangeDateTime").hasClass("text-success"))
        ChangeDateTime = true;
    else
        ChangeDateTime = false;
    argument.push(ChangeDateTime);//ChangeDateTime    15

    let Batch = jQuery('#SelectBatch').val();
    let BatchQIDSplit = Batch.split(',');
    let BatchQID = BatchQIDSplit[0];

    if (BatchQID === "Select Batch")
        BatchQID = '';
    argument.push(BatchQID);//BatchQID     16

    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID     17

    argument.push(false);//IsConfirmed    18


    argument.push('');//ConfirmKeeperQID     19

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    20

    let IsClosed = false;
    //if ($("#text-dark").hasClass("text-danger"))
    if ($("#labelIsClosed").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    21

    let ReferenceModule = $('#inputReferenceModule').val();//ReferenceModule
    if (ReferenceModule === null || ReferenceModule === "undefined")
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (ReferenceID === null || ReferenceID === "undefined")
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (ReferenceDate === null || ReferenceDate === "undefined")
        argument.push('');
    else
        argument.push(ReferenceDate);////ReferenceDate

    let SourceWarehouseQID = $('#inputhiddenSourceWarehouseQID').val();//SourceWarehouseQID
    if (SourceWarehouseQID === null || SourceWarehouseQID === "undefined")
        argument.push('');
    else
        argument.push(SourceWarehouseQID);////SourceWarehouseQID

    let SourceQID = $('#inputhiddenSourceQID').val();//SourceQID
    if (SourceQID === null || SourceQID === "undefined")
        argument.push('');
    else
        argument.push(SourceQID);////SourceQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Upd";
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
                //viewTableLocalizations(response.d);
                if (iQID === '') ShowNewTransactions(response.d);
                else { UpdateTransactionRow(argument); }
                clearForm();
                clearDetailForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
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

    var WarehouseQID = $('#inputhiddenWarehouse').val();
    var iQID = $('#inputhiddenTransaction').val();

    var keysArgu = [WarehouseQID, iQID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Transactions]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = '';
    Keys = 'Key1St=' + Key1St + '|' + Key2Nd;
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
                if (SaveResponse.includes('0')) AlertDissmissalText("Transaction Localizations Was Not Saved!", "Danger", "#divTransactions", "before");
                else AlertDissmissalText("Transaction Localizations Saved Successfully!", "Success", "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

function ShowNewTransactions(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    if (!!rows.iData) {
        for (c = 0; c < rows.iData.length; ++c) {

            var row = rows.iData[c];
            var iQID = row["iQID"];
            var iUID = row["iUID"];
            var DateTime = row["DateTime"];
            var ImpactWarehouseQID = row["ImpactWarehouseQID"];
            var WarehouseQID = row["WarehouseQID"];
            var WarehouseQID_Name = row["WarehouseQID_Name"];
            var ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
            var ImpactQID_Name = row["ImpactQID_Name"];
            var Description = row["Description"];
            var IsConfirmed = row["IsConfirmed"];
            var GranteeQID_Name = row["GranteeQID_Name"]


            newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + WarehouseQID + '-' + iQID + '-tr">';
            newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DateTimeField">' + DateTime + '</td>';
            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField">' + ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name + '</td>';
            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + ImpactQID_Name + '</td>';
            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + GranteeQID_Name + '</td>';
            newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DescriptionField">' + Description + '</td>'

            newrowdetails += '<td class="text-center">';
            //table row Controls
            newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + iQID + '" onclick="Transactions_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
            if (IsConfirmed === true || IsConfirmed === 'True')
                newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
            else
                newrowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + iQID + '" onclick="Transactions_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
            //end table row
            newrowdetails += '</td>';
            newrowdetails += '</tr>';

        }

        $('#tbodyTransactions').prepend(newrowdetails);
    }
}

function UpdateTransactionRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenTransaction').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let DateTime = row[6];
    let Description = row["Description"];
    let IsConfirmed = row[18];
    let ImpactWarehouseQID_Name = $('#inputhiddenImpactWarehouse_Name').val();
    let WarehouseQID_Name = $('#inputhiddenWarehouse_Name').val();
    let ImpactQID_Name = $('#inputhiddenImpactQID_Name').val();

    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-DateTimeField').text(DateTime);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField').text(ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField').text(ImpactQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-DescriptionField').text(Description);

    if (IsConfirmed === true || IsConfirmed === 'True')
        UpdRow.find('#' + WarehouseQID + '-' + iQID + '-delbtn').attr("disabled", "true");
}

//Delete
function Transactions_Delete() {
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
    let iQID = $('#inputhiddenTransaction').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Del";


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
                $('#inputhiddenWarehouse').val('');
                $('#inputhiddenTransaction').val('');
                $('#inputhiddenProductQID').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText("Sorry You Cant Delete This Transaction, it is Already Used!!", "Danger", "#divTransactions", "before");
                else {
                    Transactions_Qry('Search');
                    AlertDissmissalText("Transaction Deleted Successfully!", "Warning", "#divTransactions", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

}

function DeleteTransaction(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["WarehouseQID"];
    $('#inputhiddenWarehouse').val(WarehouseQID);

    var iQID = row["iQID"];
    $('#inputhiddenTransaction').val(iQID);

}

//Confirm
function Transactions_Confirm() {
    
    let WarehouseQID = jQuery('#SelectWarehouse').val();
    let iQID = $('#inputhiddenTransaction').val();
    let ConfirmKeeperQID = $('#inputhiddenKeeper').val();

    let href = '/WRM/Transactions_Confirm/' + WarehouseQID + '/' + iQID + '/' + ConfirmKeeperQID;

    window.open(href, '_blank');
}

//View
function BBR(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
    }
    else
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
}
function Transactions_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let WarehouseQID = Argus[0];
    let iQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(WarehouseQID);//WarehouseQID
    argument.push(iQID);//iQID
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//BatchQID
    //let keeper = $('#inputhiddenKeeper').val();
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    let CurrentKeeperQID = $('#inputhiddenKeeper').val();
    argument.push(CurrentKeeperQID);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry";
    }
    else {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry_Closed";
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
                if (event === 'ViewCick') {
                    ViewTransactions(response.d);
                    $("#SelectWarehouse").attr("disabled", "true");
                    $("#SelectImpactQID").attr("disabled", "true");
                    TransactionProducts_Qry();
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteTransaction(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}

function ViewTransactions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let WarehouseQID = row["WarehouseQID"];
    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Description = row["Description"];
    let DateTime = row["DateTime"];
    let ReserveEndDateTime = row["ReserveEndDateTime"];
    let RepQID = row["RepQID"];
    let GranteeQID = row["GranteeQID"];
    let ImpactWarehouseQID = row["ImpactWarehouseQID"];
    let ImpactQID = row["ImpactQID"];
    let Impact = row["Impact"];
    let ExtraCost = row["ExtraCost"];
    let UnitCost = row["UnitCost"];
    let ChangeDateTime = row["ChangeDateTime"];
    let BatchQID = row["BatchQID"];
    let IsConfirmed = row["IsConfirmed"];
    let KeeperQID = row["KeeperQID"];
    let ConfirmKeeperQID = row["ConfirmKeeperQID"];
    let IsDeleted = row["IsDeleted"];
    let IsClosed = row["IsClosed"];
    let iAccountQID = row["iAccountQID"];
    let ImpactQID_Name = row["ImpactQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let SourceWarehouseQID = row["SourceWarehouseQID"];
    let SourceQID = row["SourceQID"];
    let ReferenceModule = row["ReferenceModule"];
    let ReferenceID = row["ReferenceID"];
    let ReferenceDate = row["ReferenceDate"];



    var ArgusDateTime = DateTime.split(' ', 2);
    let TrDate = ArgusDateTime[0];
    let TrTime = ArgusDateTime[1];


    var standardDiv = jQuery('#DataTabStandard');

    let EmptyLbl = 'This Field Is Empty';

    $('#fileUploadContianer').html('');
    let path = window.location.href.split('/');
    let _Module = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${_Module}|,SourceQID1:|${WarehouseQID}|,SourceQID2:|${iQID}|,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${DateTime}"
                        width="100%" height="750px"></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    $('#inputhiddenSourceWarehouseQID').val(SourceWarehouseQID);
    $('#inputhiddenSourceQID').val(SourceQID);
    GetSourceTransaction();

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(iQID);
    $('#inputhiddenTransactionID').val(iUID);
    $('#inputhiddenTransactionConfirm').val(IsConfirmed);
    //$('#inputhiddenImpact').val(Impact);
    $('#inputhiddenRep').val(RepQID);
    $('#inputhiddenImpactWarehouse').val(ImpactWarehouseQID);
    $('#inputhiddenWarehouse_Name').val(WarehouseQID_Name);
    $('#inputhiddenImpact').val(Impact);
    $('#inputhiddenImpactQID').val(ImpactQID);
    $('#inputhiddenImpactQID_Name').val(ImpactQID_Name);
    $('#inputhiddeniAccountQID').val(iAccountQID);


    $("#detailTab").removeClass(["disabled"]);
    $("#sourceTrxTab").removeClass(["disabled"]);
    $("#filesTab").removeClass(["disabled"]);

    //basictab
    standardDiv.find('#textareaDescription').val(Description);
    jQuery('#labeliUID').text(iUID);

    jQuery('#inputDateTime').val(TrDate);
    $("#inputDateTime").on('dp.change', function (e) {
        $(this).val(TrDate);
    });
    jQuery('#inputTime').val(TrTime);
    $("#inputTime").on('dp.change', function (e) {
        $(this).val(TrTime);
    });

    if (ReserveEndDateTime !== '' || ReserveEndDateTime !== 'undefined') {
        var ArgusReserveEndDateTime = ReserveEndDateTime.split(' ', 2);
        let ResDate = ArgusReserveEndDateTime[0];
        let ResTime = ArgusReserveEndDateTime[1];

        jQuery('#inputReserveEndDateTime').val(ResDate);
        $("#inputReserveEndDateTime").on('dp.change', function (e) {
            $(this).val(ResDate);
        });
        jQuery('#inputReserveEndTime').val(ResTime);
        $("#inputReserveEndTime").change(function () {
            $(this).val(ResTime);
        });
    }


    ConfirmTransaction(IsConfirmed);
    checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed);
    //GetSourceTransaction();

    //if (SourceQID !== '' && SourceWarehouseQID !== '' &&
    //    SourceQID !== undefined && SourceWarehouseQID !== undefined) {
    //}

    if (UnitCost === true || UnitCost === "True")
        $("#divUnitCost").removeClass(["d-none"]);
    else
        $("#divUnitCost").addClass(["d-none"]);

    if (ExtraCost === true || ExtraCost === "True")
        $("#divExtraCost").removeClass(["d-none"]);
    else
        $("#divExtraCost").addClass(["d-none"]);

    if (ChangeDateTime === true || ChangeDateTime === "True") {
        $("#inputDateTime").removeAttr("disabled");
        $("#inputTime").removeAttr("disabled");
    }
    else {
        $("#inputDateTime").attr("disabled", "true");
        $("#inputTime").attr("disabled", "true");
    }

    hideDefLbls();
    if (Impact === 'J0C' || Impact === 'K0R') { $("#divReserveEndDateTime").removeClass(["d-none"]); }
    else { $("#divReserveEndDateTime").addClass(["d-none"]); }
    if (Impact === 'ES0' || Impact === 'FU0') {
        $("#divImpactWarehouse").removeClass(["d-none"]);
        $("#hidefromspan").removeClass(["d-none"]);
        $("#hidetospan").removeClass(["d-none"]);
    }
    else {
        $("#divImpactWarehouse").addClass(["d-none"]);
        $("#hidefromspan").addClass(["d-none"]);
        $("#hidetospan").addClass(["d-none"]);
    }
    if (Impact === 'D0A') {
        $("#divSelectBatch").removeClass(["d-none"]);
    }
    else {
        $("#divSelectBatch").addClass(["d-none"]);
    }

    $('#inputReferenceModule').val(ReferenceModule);
    $('#inputReferenceID').val(ReferenceID);
    $('#inputReferenceDate').val(ReferenceDate);

    //systemtab
    jQuery('#labelWarehouseQID').text(WarehouseQID);
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelRepQID').text(RepQID);
    jQuery('#labelGranteeQID').text(GranteeQID);
    jQuery('#labelImpactWarehouseQID').text(ImpactWarehouseQID);
    jQuery('#labelImpactQID').text(ImpactQID);
    jQuery('#labelBatchQID').text(BatchQID);
    jQuery('#labelKeeperQID').text(KeeperQID);
    jQuery('#labelConfirmKeeperQID').text(ConfirmKeeperQID);

    if (GranteeQID === '')
        jQuery('#labelGranteeQID').text(EmptyLbl);
    if (ImpactWarehouseQID === '')
        jQuery('#labelImpactWarehouseQID').text(EmptyLbl);
    if (BatchQID === '')
        jQuery('#labelBatchQID').text(EmptyLbl);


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
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let WarehouseQID = row["WarehouseQID"];
    let GranteeQID = row["GranteeQID"];
    let ImpactWarehouseQID = row["ImpactWarehouseQID"];
    let ImpactQID = row["ImpactQID"];
    let BatchQID = row["BatchQID"];

    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let GranteeQID_Name = row["GranteeQID_Name"];
    let ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
    let ImpactQID_Name = row["ImpactQID_Name"];
    let BatchQID_Description = row["BatchQID_Description"];



    let warehouseoption = '<option id="selectedWarehouseOption" value="' + WarehouseQID + '"  disapled>' + WarehouseQID_Name + '</option>\n';
    jQuery('#SelectWarehouse').append(warehouseoption);
    jQuery('#SelectWarehouse').val(WarehouseQID);
    $("#SelectWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


        let impactoption = '<option id="selectedimpactoption" value="' + ImpactQID + '" disapled>' + ImpactQID_Name + '</option>\n';
        jQuery('#SelectImpactQID').append(impactoption);
        jQuery('#SelectImpactQID').val(ImpactQID);
        $("#SelectImpactQID").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
        

        let impactwarehouseoption = '<option id="selectedImpactWarehouseOption" value="' + ImpactWarehouseQID + '" disapled>' + ImpactWarehouseQID_Name + '</option>\n';
        jQuery('#SelectImpactWarehouse').append(impactwarehouseoption);
        jQuery('#SelectImpactWarehouse').val(ImpactWarehouseQID);
        $("#SelectImpactWarehouse").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });


    //if ($('#SelectImpactWarehouse').val() !== $('#SelectWarehouse').val()) {
    //    $('#divImpactWarehouse').removeClass(["d-none"]);
    //    $('#hidefromspan').removeClass(["d-none"]);
    //    $('#hidetospan').removeClass(["d-none"]);
    //}

        let granteeoption = '<option id="selectedgranteeoption" value="' + GranteeQID + '" disapled>' + GranteeQID_Name + '</option>\n';
        jQuery('#SelectGrantee').append(granteeoption);
        jQuery('#SelectGrantee').val(GranteeQID);
        $("#SelectGrantee").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
        //let granteeoption = '<optgroup id="selectedgranteeoption" label="Selected Grantee">\n';
        //granteeoption += '<option value="' + GranteeQID + '">' + GranteeQID_Name + '</option>\n';
        //granteeoption += '</optgroup>';
        //jQuery('#SelectGrantee').append(granteeoption);
        //jQuery('#SelectGrantee').val(GranteeQID);
        //$("#SelectGrantee").select2().on('select2:select', function (evt) {
        //    $(this).attr("title", $(this).val());
       //});
  

    if (BatchQID !== '') {
        let batchoption = '<option id="selectedBatchOption" value="' + BatchQID + '" disapled>' + BatchQID_Description + '</option>\n';
        jQuery('#SelectBatch').append(batchoption);
        jQuery('#SelectBatch').val(BatchQID);
        $("#SelectBatch").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }


    let TransactioniQID = $('#inputhiddenTransaction').val();
    let ObjectName = '[iWrm].[Transactions]';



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

//Source Transaction
function GetSourceTransaction() {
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

    let WarehouseQID = $('#inputhiddenSourceWarehouseQID').val();
    argument.push(WarehouseQID);//WarehouseQID
    let iQID = $('#inputhiddenSourceQID').val();
    argument.push(iQID);//iQID
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//BatchQID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    //let Top = 'Top 1';
    argument.push('Top 2');//Top
    let SourceTransaction = $('#searchSourceTransaction').val();
    if (SourceTransaction !== '') {
        let Where = "iUID = '" + SourceTransaction + "'";
        argument.push(Where);//Where
    }
    else {
        argument.push('');//Where
    }
    argument.push('');//Keyword
    argument.push('');//Order
    //let CurrentKeeperQID = $('#inputhiddenKeeper').val();
    argument.push('');

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    //if (SourceTransaction === '') {
    //    return;
    //}

    var srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry";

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
            ViewSourceTransactions(response.d);
        },
        error: function (response, status, err) {
            AlertDissmissalText(err, "Danger", "#divTransactions", "before");
        }
    });
}

function ViewSourceTransactions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    if (rows.iData.length === 0) {
        AlertDissmissalText('No Transation Found With this IUID', "Danger", "#searchSourceTransaction", "after");
        return;
    }
    if (rows.iData.length === 1) {
        let stringRow = JSON.stringify(rows.iData[0]);
        let row = JSON.parse(stringRow);


        let WarehouseQID = row["WarehouseQID"];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Description = row["Description"];
        let ImpactQID_Name = row["ImpactQID_Name"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let GranteeQID_Name = row["GranteeQID_Name"];
        let ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];

        $('#inputhiddenSourceWarehouseQID').val(WarehouseQID);
        $('#inputhiddenSourceQID').val(iQID);
        $('#inputST_IUID').val(iUID);
        $('#inputST_Description').val(Description);
        $('#inputST_Grantee').val(GranteeQID_Name);
        $('#inputST_Warehouse').val(WarehouseQID_Name);
        $('#inputST_Impact').val(ImpactQID_Name);
        $('#inputST_ImpactWarehouse').val(ImpactWarehouseQID_Name);
    }
}


//Details Actions
// qry
function TransactionProducts_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionDetailsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    WarehouseQID = $('#inputhiddenWarehouse').val();
    TransactionQID = $('#inputhiddenTransaction').val();
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push('');//SID       
    argument.push('');//BarCode       
    argument.push('');//ProductQID       
    argument.push('');//KitQID       
    argument.push('');//RootQID       
    argument.push('');//CopySID       
    argument.push('');//UomQID       
    argument.push('');//PackageQID       
    argument.push('');//ExtensionQID       
    argument.push('');//ValueQID       
    argument.push('');//BatchQID       
    argument.push('');//BatchSID       
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//SourceSID    
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    argument.push('');//Top
    argument.push('IsDeleted !=1 AND SourceSID is Null');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (Keyword === "%%")
        Keyword = '';
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;
    var srv = "";
    if (!includeClosedTransactions) {
         srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_Closed";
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
                ShowTransactionProductsResults(response.d);
                ShowTransactionProducts(response.d);
                $("#TransactionDetailsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}
 
function ShowTransactionProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactionDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionProducts", "before");
        return;
    }
    formLbl = "$('#detailFormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var TransactionQID = row["TransactionQID"];
        var SID = row["SID"];
        var ProductQID = row["ProductQID"];
        var ProductQID_Name = row["ProductQID_Name"];
        var IsConfirmed = row["IsConfirmed"];
        var UnitCost = row["UnitCost"];
        var Quantity = row["Quantity"];
        var TotalQuantity = row["TotalQuantity"];
        var ProductQID_iUID = row["ProductQID_iUID"];
        var OnHand = row["OnHand"];
        var BatchLot = row["BatchLot"];
        var LocalOnHand = row["LocalOnHand"];
        var ExpiredDate = row["ExpiredDate"];

        rowdetails += '<tr class="align-content-center"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${ProductQID_iUID}</span>
               </div>
                <div class="col-12">
                     <span>${ProductQID_Name}</span>
                </div>
            </div>` +
            '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${BatchLot}</span>
               </div>
                <div class="col-12">
                     <span>${ExpiredDate}</span>
                </div>
            </div>`
            + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' + Quantity + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' + TotalQuantity + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + ',' + ProductQID + '" onclick="TransactionProduct_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            rowdetails += '<button  id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-delbtnDetail"  class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + '" onclick="TransactionProduct_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactionDetails').append(rowdetails);

}

function ShowTransactionProductsResults(result) {

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

//save
function TransactionProducts_Save() {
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
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProduct').val();
    let event = '';

    if (SID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(TransactionQID);//TransactionQID   1
        argument.push('');//SID   2
        event = 'Insert';

    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(TransactionQID);//TransactionQID  2
        argument.push(TransactionQID);//TransactionQID 3
        argument.push(SID);//SID  4
        argument.push(SID);//SIDOld 5
        event = 'Update';
    }
    let UsingBarcode = $('#UsingBarcode').val();
    var ProductQID = '';
    if (UsingBarcode === 'true') {
        let BarCode = $('#hiddeninputBarcode').val();
        argument.push(BarCode);//BarCode 3-6
        ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    else {
        argument.push('');//BarCode 3-6
        ProductQID = $('#SelectProduct').val();
        if (ProductQID === '')
           ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    GetProductName(ProductQID);
    argument.push('');//KitQID 5-8
    argument.push('');//RootQID 6-9
    argument.push(0);//Decimal 7-10

    let CopySID = jQuery('#SelectCopy').val();
    if (CopySID === "Load")
        CopySID = '';
    argument.push(CopySID);//CopySID 8-11

    let OriginNumber = $('#inputOriginNumber').val();
    argument.push(OriginNumber);//OriginNumber  9-12
    if (UsingBarcode === 'true') {
        let UomQID = $('#hiddeninputUomQID').val();
        let UomQuantity = $('#hiddeninputUomQuantity').val();
        let PackageQID = $('#hiddeninputPackageQID').val();
        let PackageQuantity = $('#hiddeninputPackageQuantity').val();

        if (UomQID !== null || UomQID !== undefined || UomQID !== 'undefined') {
            argument.push(UomQID);//UomQID 10-13
        }
        else {
            argument.push('');//UomQID 10-13
        }

        if (UomQuantity !== null || UomQuantity !== undefined || UomQuantity !== 'undefined') {
            argument.push(UomQuantity);//UomQuantity 11-14
        }
        else {
            argument.push('');//UomQuantity 11-14
        }
        if (PackageQID !== null || PackageQID !== undefined || PackageQID !== 'undefined') {
            argument.push(PackageQID);//PackageQID 12-15
        }
        else {
            argument.push('');//PackageQID 12-15
        }
        if (PackageQuantity !== null || PackageQuantity !== undefined || PackageQuantity !== 'undefined') {
            argument.push(PackageQuantity);//PackageQuantity  13-16   
        }
        else {
            argument.push('');//PackageQuantity  13-16  
        }
    }
    else {
        argument.push('');//UomQID 10-13
        argument.push('');//UomQuantity 11-14
        argument.push('');//PackageQID 12-15
        argument.push('');//PackageQuantity  13-16   
    }
    argument.push('');//ExtensionQID 14-17
    argument.push('');//ValueQID 15-18
    argument.push('');//ValueSeries 16-19
  
    let Batch = jQuery('#SelectBatchProduct').val();
    let BatchSplit = Batch.split(',', 2);
    var BatchQID = BatchSplit[0];
    var BatchSID = BatchSplit[1];
    if (BatchQID === "Load" || BatchQID === "" || BatchQID === "Select Batch Product") {
        BatchQID = '';
        BatchSID = '';
        argument.push(BatchQID);//BatchQID  17-20
        argument.push(BatchSID);//BatchSID  18-21
    }
    else {
        argument.push(BatchQID);//BatchQID  17-20
        //let BatchSID = jQuery('#SelectBatchProduct').val();
        argument.push(BatchSID);//BatchSID  18-21
    }  

    let ExpiredDate = $('#inputExpiredDate').val();
    argument.push(ExpiredDate);//ExpiredDate 19-22
    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 20-23
    let UnitCost = $('#inputUnitCost').val();
    if ($('#inputUnitCost').val() === '')
        UnitCost = 0;
    argument.push(UnitCost);//UnitCost 21-24
    argument.push(1);//Value1 22-25
    argument.push(1);//Value2 23-26
    argument.push(1);//Value3 24-27
    let ExtraCost = $('#inputExtraCost').val();
    if ($('#inputExtraCost').val() === '')
        ExtraCost = 0;
    argument.push(ExtraCost);//ExtraCost 25-28
    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    argument.push(DateTime);//DateTime    26-29
    argument.push('');//AllocatedEndDateTime 27-30

    let RepQID = jQuery('#inputhiddenRep').val();
    argument.push(RepQID);//RepQID 28-31

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load")
        GranteeQID = '';
    argument.push(GranteeQID);//GranteeQID 29-32

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    if (ImpactWarehouseQID === '') {
        ImpactWarehouseQID = $('#inputhiddenWarehouse').val();
    }

    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID   30-33

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    //let ImpactQID = jQuery('#SelectImpactQID').val();
    if (ImpactQID === '') {
        ImpactQID = jQuery('#inputhiddenImpactQID').val();
    }
    argument.push(ImpactQID);//ImpactQID    31-34

    let Impact = $('#inputhiddenImpact').val();
    let LocalOnHand = $('#labelBalanceLocaldetail').text();
    LocalOnHand = LocalOnHand * 1;

    //if ((Impact === 'J0S' || Impact === 'FU0') && (Quantity > LocalOnHand)) {
    //     AlertDissmissalText('Couldn\'t complete Transaction, Please check your Balance first...!', "Danger", "#divTransactionProducts", "before");             
    //    return;
    //}
    argument.push(Impact);//Impact    32-35

    argument.push('');//LocalImpactQuantity 33-36
    argument.push('');//ImpactQuantity 34-37
    //argument.push('');//LocalOnHand 35-38
    //let LocalOnHand = jQuery('#labelBalanceLocaldetail').val();
    if (LocalOnHand === null || LocalOnHand === 'undefined' || LocalOnHand === "0")
        LocalOnHand = 0;
    argument.push(LocalOnHand);//LocalOnHand 35-38
    argument.push('');//LocalAllocatedQuantity 36-39
    argument.push('');//LocalFreeQuantity 37-40    
    //argument.push('');//OnHand 41
    let OnHand = jQuery('#labelBalancedetail').val();
    if (OnHand === null || OnHand === 'undefined' || OnHand === "0")
        OnHand = 0;
    argument.push(OnHand);//OnHand 38-41
    argument.push('');//AllocatedQuantity 39-42
    argument.push(0);//FreeQuantity 40-43
    argument.push('');//SourceSID 41-44
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID 42-45

    argument.push(false);//IsConfirmed 43-46

    argument.push('');//ConfirmKeeperQID 44-47

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    45-48

    let IsClosed = false;
    if ($("#text-dark").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    46-49

    var standardDiv = jQuery('#DataTabStandarddetail');

    let Notes = standardDiv.find('#textareaDetailNotes').val();
    argument.push(Notes);//Notes   47-50


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Upd";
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
                if (SID === '') ShowNewTransactionProducts(response.d);
                else { UpdateProductRow(argument); }
                $('.bs-addDetail-modal-lg').modal('hide');
                //ShowBalances();
                //ShowLocalBalance();
                clearDetailForm();
                if (event === 'Insert') AlertDissmissalText('Transaction Product Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Transaction Product Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function TransactionProducts_Save_Continue() {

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
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProduct').val();
    let event = '';

    if (SID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(TransactionQID);//TransactionQID   1
        argument.push('');//SID   2
        event = 'Insert';

    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(TransactionQID);//TransactionQID  2
        argument.push(TransactionQID);//TransactionQID 3
        argument.push(SID);//SID  4
        argument.push(SID);//SIDOld 5
        event = 'Update';
    }
    let UsingBarcode = $('#UsingBarcode').val();
    var ProductQID = '';
    if (UsingBarcode === 'true') {
        let BarCode = $('#hiddeninputBarcode').val();
        argument.push(BarCode);//BarCode 3-6
        ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    else {
        argument.push('');//BarCode 3-6
        ProductQID = $('#SelectProduct').val();
        if (ProductQID === '')
            ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    GetProductName(ProductQID);
    argument.push('');//KitQID 5-8
    argument.push('');//RootQID 6-9
    argument.push(0);//Decimal 7-10

    let CopySID = jQuery('#SelectCopy').val();
    if (CopySID === "Load")
        CopySID = '';
    argument.push(CopySID);//CopySID 8-11

    let OriginNumber = $('#inputOriginNumber').val();
    argument.push(OriginNumber);//OriginNumber  9-12
    if (UsingBarcode === 'true') {
        let UomQID = $('#hiddeninputUomQID').val();
        let UomQuantity = $('#hiddeninputUomQuantity').val();
        let PackageQID = $('#hiddeninputPackageQID').val();
        let PackageQuantity = $('#hiddeninputPackageQuantity').val();

        if (UomQID !== null || UomQID !== undefined || UomQID !== 'undefined') {
            argument.push(UomQID);//UomQID 10-13
        }
        else {
            argument.push('');//UomQID 10-13
        }

        if (UomQuantity !== null || UomQuantity !== undefined || UomQuantity !== 'undefined') {
            argument.push(UomQuantity);//UomQuantity 11-14
        }
        else {
            argument.push('');//UomQuantity 11-14
        }
        if (PackageQID !== null || PackageQID !== undefined || PackageQID !== 'undefined') {
            argument.push(PackageQID);//PackageQID 12-15
        }
        else {
            argument.push('');//PackageQID 12-15
        }
        if (PackageQuantity !== null || PackageQuantity !== undefined || PackageQuantity !== 'undefined') {
            argument.push(PackageQuantity);//PackageQuantity  13-16   
        }
        else {
            argument.push('');//PackageQuantity  13-16  
        }
    }
    else {
        argument.push('');//UomQID 10-13
        argument.push('');//UomQuantity 11-14
        argument.push('');//PackageQID 12-15
        argument.push('');//PackageQuantity  13-16   
    }
    argument.push('');//ExtensionQID 14-17
    argument.push('');//ValueQID 15-18
    argument.push('');//ValueSeries 16-19

    let Batch = jQuery('#SelectBatchProduct').val();
    let BatchSplit = Batch.split(',', 2);
    var BatchQID = BatchSplit[0];
    var BatchSID = BatchSplit[1];
    if (BatchQID === "Load" || BatchQID === "" || BatchQID === "Select Batch Product") {
        BatchQID = '';
        BatchSID = '';
        argument.push(BatchQID);//BatchQID  17-20
        argument.push(BatchSID);//BatchSID  18-21
    }
    else {
        argument.push(BatchQID);//BatchQID  17-20
        //let BatchSID = jQuery('#SelectBatchProduct').val();
        argument.push(BatchSID);//BatchSID  18-21
    }

    let ExpiredDate = $('#inputExpiredDate').val();
    argument.push(ExpiredDate);//ExpiredDate 19-22
    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 20-23
    let UnitCost = $('#inputUnitCost').val();
    if ($('#inputUnitCost').val() === '')
        UnitCost = 0;
    argument.push(UnitCost);//UnitCost 21-24
    argument.push(1);//Value1 22-25
    argument.push(1);//Value2 23-26
    argument.push(1);//Value3 24-27
    let ExtraCost = $('#inputExtraCost').val();
    if ($('#inputExtraCost').val() === '')
        ExtraCost = 0;
    argument.push(ExtraCost);//ExtraCost 25-28
    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    argument.push(DateTime);//DateTime    26-29
    argument.push('');//AllocatedEndDateTime 27-30

    let RepQID = jQuery('#inputhiddenRep').val();
    argument.push(RepQID);//RepQID 28-31

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load")
        GranteeQID = '';
    argument.push(GranteeQID);//GranteeQID 29-32

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    if (ImpactWarehouseQID === '') {
        ImpactWarehouseQID = $('#inputhiddenWarehouse').val();
    }

    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID   30-33

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    //let ImpactQID = jQuery('#SelectImpactQID').val();
    if (ImpactQID === '') {
        ImpactQID = jQuery('#inputhiddenImpactQID').val();
    }
    argument.push(ImpactQID);//ImpactQID    31-34

    let Impact = $('#inputhiddenImpact').val();
    let LocalOnHand = $('#labelBalanceLocaldetail').text();
    LocalOnHand = LocalOnHand * 1;

    //if ((Impact === 'J0S' || Impact === 'FU0') && (Quantity > LocalOnHand)) {
    //     AlertDissmissalText('Couldn\'t complete Transaction, Please check your Balance first...!', "Danger", "#divTransactionProducts", "before");             
    //    return;
    //}
    argument.push(Impact);//Impact    32-35

    argument.push('');//LocalImpactQuantity 33-36
    argument.push('');//ImpactQuantity 34-37
    //argument.push('');//LocalOnHand 35-38
    //let LocalOnHand = jQuery('#labelBalanceLocaldetail').val();
    if (LocalOnHand === null || LocalOnHand === 'undefined' || LocalOnHand === "0")
        LocalOnHand = 0;
    argument.push(LocalOnHand);//LocalOnHand 35-38
    argument.push('');//LocalAllocatedQuantity 36-39
    argument.push('');//LocalFreeQuantity 37-40    
    //argument.push('');//OnHand 41
    let OnHand = jQuery('#labelBalancedetail').val();
    if (OnHand === null || OnHand === 'undefined' || OnHand === "0")
        OnHand = 0;
    argument.push(OnHand);//OnHand 38-41
    argument.push('');//AllocatedQuantity 39-42
    argument.push(0);//FreeQuantity 40-43
    argument.push('');//SourceSID 41-44
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID 42-45

    argument.push(false);//IsConfirmed 43-46

    argument.push('');//ConfirmKeeperQID 44-47

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    45-48

    let IsClosed = false;
    if ($("#text-dark").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    46-49

    var standardDiv = jQuery('#DataTabStandarddetail');

    let Notes = standardDiv.find('#textareaDetailNotes').val();
    argument.push(Notes);//Notes   47-50

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Upd";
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
                ViewTransactionProducts(response.d);
                ViewDetailSelectCommands(response.d);
                if (SID === '') ShowNewTransactionProducts(response.d);
                else { UpdateProductRow(argument); }
                //ShowBalances();
                //ShowLocalBalance();
                if (event === 'Insert') AlertDissmissalText('Transaction Product Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Transaction Product Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function TransactionProducts_Save_New() {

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
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProduct').val();
    let event = '';

    if (SID === '') {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(TransactionQID);//TransactionQID   1
        argument.push('');//SID   2
        event = 'Insert';

    }
    else {
        argument.push(WarehouseQID);//WarehouseQID   0
        argument.push(WarehouseQID);//WarehouseQIDOld 1
        argument.push(TransactionQID);//TransactionQID  2
        argument.push(TransactionQID);//TransactionQID 3
        argument.push(SID);//SID  4
        argument.push(SID);//SIDOld 5
        event = 'Update';
    }
    let UsingBarcode = $('#UsingBarcode').val();
    var ProductQID = '';
    if (UsingBarcode === 'true') {
        let BarCode = $('#hiddeninputBarcode').val();
        argument.push(BarCode);//BarCode 3-6
        ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    else {
        argument.push('');//BarCode 3-6
        ProductQID = $('#SelectProduct').val();
        if (ProductQID === '')
            ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    GetProductName(ProductQID);
    argument.push('');//KitQID 5-8
    argument.push('');//RootQID 6-9
    argument.push(0);//Decimal 7-10

    let CopySID = jQuery('#SelectCopy').val();
    if (CopySID === "Load")
        CopySID = '';
    argument.push(CopySID);//CopySID 8-11

    let OriginNumber = $('#inputOriginNumber').val();
    argument.push(OriginNumber);//OriginNumber  9-12
    if (UsingBarcode === 'true') {
        let UomQID = $('#hiddeninputUomQID').val();
        let UomQuantity = $('#hiddeninputUomQuantity').val();
        let PackageQID = $('#hiddeninputPackageQID').val();
        let PackageQuantity = $('#hiddeninputPackageQuantity').val();

        if (UomQID !== null || UomQID !== undefined || UomQID !== 'undefined') {
            argument.push(UomQID);//UomQID 10-13
        }
        else {
            argument.push('');//UomQID 10-13
        }

        if (UomQuantity !== null || UomQuantity !== undefined || UomQuantity !== 'undefined') {
            argument.push(UomQuantity);//UomQuantity 11-14
        }
        else {
            argument.push('');//UomQuantity 11-14
        }
        if (PackageQID !== null || PackageQID !== undefined || PackageQID !== 'undefined') {
            argument.push(PackageQID);//PackageQID 12-15
        }
        else {
            argument.push('');//PackageQID 12-15
        }
        if (PackageQuantity !== null || PackageQuantity !== undefined || PackageQuantity !== 'undefined') {
            argument.push(PackageQuantity);//PackageQuantity  13-16   
        }
        else {
            argument.push('');//PackageQuantity  13-16  
        }
    }
    else {
        argument.push('');//UomQID 10-13
        argument.push('');//UomQuantity 11-14
        argument.push('');//PackageQID 12-15
        argument.push('');//PackageQuantity  13-16   
    }
    argument.push('');//ExtensionQID 14-17
    argument.push('');//ValueQID 15-18
    argument.push('');//ValueSeries 16-19

    let Batch = jQuery('#SelectBatchProduct').val();
    let BatchSplit = Batch.split(',', 2);
    var BatchQID = BatchSplit[0];
    var BatchSID = BatchSplit[1];
    if (BatchQID === "Load" || BatchQID === "" || BatchQID === "Select Batch Product") {
        BatchQID = '';
        BatchSID = '';
        argument.push(BatchQID);//BatchQID  17-20
        argument.push(BatchSID);//BatchSID  18-21
    }
    else {
        argument.push(BatchQID);//BatchQID  17-20
        //let BatchSID = jQuery('#SelectBatchProduct').val();
        argument.push(BatchSID);//BatchSID  18-21
    }

    let ExpiredDate = $('#inputExpiredDate').val();
    argument.push(ExpiredDate);//ExpiredDate 19-22
    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity 20-23
    let UnitCost = $('#inputUnitCost').val();
    if ($('#inputUnitCost').val() === '')
        UnitCost = 0;
    argument.push(UnitCost);//UnitCost 21-24
    argument.push(1);//Value1 22-25
    argument.push(1);//Value2 23-26
    argument.push(1);//Value3 24-27
    let ExtraCost = $('#inputExtraCost').val();
    if ($('#inputExtraCost').val() === '')
        ExtraCost = 0;
    argument.push(ExtraCost);//ExtraCost 25-28
    let DateTime = jQuery('#inputDateTime').val() + ' ' + jQuery('#inputTime').val();
    argument.push(DateTime);//DateTime    26-29
    argument.push('');//AllocatedEndDateTime 27-30

    let RepQID = jQuery('#inputhiddenRep').val();
    argument.push(RepQID);//RepQID 28-31

    let GranteeQID = jQuery('#SelectGrantee').val();
    if (GranteeQID === "Load")
        GranteeQID = '';
    argument.push(GranteeQID);//GranteeQID 29-32

    let ImpactWarehouseQID = jQuery('#SelectImpactWarehouse').val();
    if (ImpactWarehouseQID === '') {
        ImpactWarehouseQID = $('#inputhiddenWarehouse').val();
    }

    argument.push(ImpactWarehouseQID);//ImpactWarehouseQID   30-33

    let ImpRep = jQuery('#SelectImpactQID').val();
    let ImpRepSplit = ImpRep.split(',');
    let ImpactQID = ImpRepSplit[0];
    //let ImpactQID = jQuery('#SelectImpactQID').val();
    if (ImpactQID === '') {
        ImpactQID = jQuery('#inputhiddenImpactQID').val();
    }
    argument.push(ImpactQID);//ImpactQID    31-34

    let Impact = $('#inputhiddenImpact').val();
    let LocalOnHand = $('#labelBalanceLocaldetail').text();
    LocalOnHand = LocalOnHand * 1;

    //if ((Impact === 'J0S' || Impact === 'FU0') && (Quantity > LocalOnHand)) {
    //     AlertDissmissalText('Couldn\'t complete Transaction, Please check your Balance first...!', "Danger", "#divTransactionProducts", "before");             
    //    return;
    //}
    argument.push(Impact);//Impact    32-35

    argument.push('');//LocalImpactQuantity 33-36
    argument.push('');//ImpactQuantity 34-37
    //argument.push('');//LocalOnHand 35-38
    //let LocalOnHand = jQuery('#labelBalanceLocaldetail').val();
    if (LocalOnHand === null || LocalOnHand === 'undefined' || LocalOnHand === "0")
        LocalOnHand = 0;
    argument.push(LocalOnHand);//LocalOnHand 35-38
    argument.push('');//LocalAllocatedQuantity 36-39
    argument.push('');//LocalFreeQuantity 37-40    
    //argument.push('');//OnHand 41
    let OnHand = jQuery('#labelBalancedetail').val();
    if (OnHand === null || OnHand === 'undefined' || OnHand === "0")
        OnHand = 0;
    argument.push(OnHand);//OnHand 38-41
    argument.push('');//AllocatedQuantity 39-42
    argument.push(0);//FreeQuantity 40-43
    argument.push('');//SourceSID 41-44
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID 42-45

    argument.push(false);//IsConfirmed 43-46

    argument.push('');//ConfirmKeeperQID 44-47

    let IsDeleted = false;
    if ($("#labelIsDeleted").hasClass("text-danger"))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    45-48

    let IsClosed = false;
    if ($("#text-dark").hasClass("text-danger"))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed    46-49

    var standardDiv = jQuery('#DataTabStandarddetail');

    let Notes = standardDiv.find('#textareaDetailNotes').val();
    argument.push(Notes);//Notes   47-50

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Upd";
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
                if (SID === '') ShowNewTransactionProducts(response.d);
                else { UpdateProductRow(argument); }
                clearDetailForm();
                if (event === 'Insert') AlertDissmissalText('Transaction Product Saved Successfully!', "Success", "addDetailModal-tabs", "after");
                else AlertDissmissalText('Transaction Product Updated Successfully!', "Success", "addDetailModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "addDetailModal-tabs", "after");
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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProduct').val();

    var keysArgu = [WarehouseQID, TransactionQID, SID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];
    var Key4Th = keysArgu[2];


    var langArgu = [];

    let ObjectName = '[iWrm].[Transaction_Products]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'Key1St=' + Key1St + '|' + Key2Nd + '|' + null + '|' + Key4Th;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        let NodeName = LangRows[il];

        let langDiv = jQuery('#' + NodeName.toLowerCase() + 'DetailDataTab');
        let LangNotes = langDiv.find('#textareaDetailNotes').val();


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
                if (SaveResponse.includes('0')) AlertDissmissalText('Transaction Product Localizations Was Not Saved!', "Danger", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Transaction Product Localizations Saved Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function ShowNewTransactionProducts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    var rownumber = '*';

    var newrowdetailDetails = '';

    formLbl = "$('#detailFormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];


        let WarehouseQID = row["WarehouseQID"];
        let TransactionQID = row["TransactionQID"];
        let SID = row["SID"];
        let ProductQID = row["ProductQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let IsConfirmed = row["IsConfirmed"];
        let UnitCost = row["UnitCost"];
        let BatchLot = row["BatchLot"];
        let Quantity = row["Quantity"];
        var TotalQuantity = row["TotalQuantity"];
        var ExpiredDate = row["ExpiredDate"];

        newrowdetailDetails += '<tr class="align-content-center bg-success text-white"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetailDetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${ProductQID_iUID}</span>
               </div>
                <div class="col-12">
                     <span>${ProductQID_Name}</span>
                </div>
            </div>` +
            '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${BatchLot}</span>
               </div>
                <div class="col-12">
                     <span>${ExpiredDate}</span>
                </div>
            </div>`
            + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' + Quantity + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' + TotalQuantity + '</td>';

        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + ',' + ProductQID + '" onclick="TransactionProduct_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            newrowdetailDetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            newrowdetailDetails += '<button  id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-delbtnDetail"  class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + '" onclick="TransactionProduct_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetailDetails += '</td>';
        newrowdetailDetails += '</tr>';

    }

    $('#tbodyTransactionDetails').prepend(newrowdetailDetails);

}

function UpdateProductRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var WarehouseQID = row[0];
    var TransactionQID = row[2];
    var SID = row[4];

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddenTransactionProduct').val(SID);
    var UpdRow = jQuery('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr');

    var ProductQID_Name = $('#inputhiddenProduct').val();    
    var Quantity = row[23];
    var ProductQID_iUID = $('#inputhiddenProductiUID').val();
    var BatchLot = $('#inputhiddenBatchLot').val();

    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField').text(ProductQID_iUID);
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField').text(BatchLot);
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField').text(Quantity);


}

//delete
function TransactionProduts_Delete() {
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
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProduct').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(TransactionQID);//TransactionQID     
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Del";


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
                jQuery('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr').remove();
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Transaction Product, it is Already Used!', "Danger", "#addDefModal-tabs", "after");
                else {
                    TransactionProducts_Qry();
                    AlertDissmissalText('Transaction Product Deleted Successfully!', "Warning", "#addDefModal-tabs", "after");
                }
                //$("#labelBalancedetail").text('');
                //$("#labelBalanceLocaldetail").text('');                
                //$('#inputQuantity').val(0);
                $('#inputhiddenTransactionProduct').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });

}

function DeleteTransactionProduct(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //if ($('#inputQuantity').val() === 0) {
    //    let LocalOnHand = row['LocalOnHand'];
    //    $('#labelBalanceLocaldetail').text(LocalOnHand);
    //    let OnHand = row['OnHand'];
    //    $('#labelBalancedetail').text(OnHand);
    //}

    var WarehouseQID = row["WarehouseQID"];
    $('#inputhiddenWarehouse').val(WarehouseQID);
    var TransactionQID = row["TransactionQID"];
    $('#inputhiddenTransaction').val(TransactionQID);
    var SID = row["SID"];
    $('#inputhiddenTransactionProduct').val(SID);

}

//view
function TransactionProduct_View(event, Argu) {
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

    var Argus = Argu.split(',', 4);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let SID = Argus[2];
    let productQID = Argus[3]

    $('#productqidhidden').val(productQID);

    //if (event === 'ViewCick') {
    //    selectBatchSIDCommands(productQID);
    //}
    //WarehouseQID = $('#inputhiddenWarehouse').val();
    //TransactionQID = $('#inputhiddenTransaction').val();
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push(SID);//SID       
    argument.push('');//BarCode       
    argument.push('');//ProductQID       
    argument.push('');//KitQID       
    argument.push('');//RootQID       
    argument.push('');//CopySID       
    argument.push('');//UomQID       
    argument.push('');//PackageQID       
    argument.push('');//ExtensionQID       
    argument.push('');//ValueQID       
    argument.push('');//BatchQID       
    argument.push('');//BatchSID       
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//SourceSID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;
    var srv = "";
    if (!includeClosedTransactions) {

        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_View";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_Closed"; 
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
                if (event === 'ViewCick') {
                    ViewTransactionProducts(response.d);
                    ViewDetailSelectCommands(response.d);
                    //viewDetailTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteTransactionProduct(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });


} 

function ViewTransactionProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let EmptyLbl = 'This Field Is Empty';
    var standardDetailDiv = jQuery('#DataTabStandarddetail');


    let WarehouseQID = row["WarehouseQID"];
    let TransactionQID = row["TransactionQID"];
    let SID = row["SID"];
    let BarCode = row["BarCode"];
    let OriginNumber = row["OriginNumber"];
    let UomQuantity = row["UomQuantity"];
    let PackageQuantity = row["PackageQuantity"];
    let ValueSeries = row["ValueSeries"];
    let ExpiredDate = row["ExpiredDate"];
    let Quantity = row["Quantity"];
    let TotalQuantity = row["TotalQuantity"];
    let UnitCost = row["UnitCost"];
    let ExtraCost = row["ExtraCost"];
    let TotalCost = row["TotalCost"];
    let LocalImpactQuantity = row["LocalImpactQuantity"];
    let ImpactQuantity = row["ImpactQuantity"];
    let LocalOnHand = row["LocalOnHand"];
    let LocalAllocatedQuantity = row["LocalAllocatedQuantity"];
    let LocalFreeQuantity = row["LocalFreeQuantity"];
    let OnHand = row["OnHand"];
    let AllocatedQuantity = row["AllocatedQuantity"];
    let FreeQuantity = row["FreeQuantity"];
    let Notes = row["Notes"];
    let RepQID = row["RepQID"];
    let ImpactWarehouseQID = row["ImpactWarehouseQID"];
    let Impact = row["Impact"];
    let ProductQID = row["ProductQID"];
    let CopySID = row["CopySID"];
    let ValueQID = row["ValueQID"];
    let BatchSID = row["BatchSID"];
    let DetailBatchQID = row["BatchQID"];
    let KitQID = row["KitQID"];
    let RootQID = row["RootQID"];
    let UomQID = row["UomQID"];
    let PackageQID = row["PackageQID"];
    let ExtensionQID = row["ExtensionQID"];
    let ExtensionQID_Name = row["ExtensionQID_Name"];
    let ProductQID_Name = row["ProductQID_Name"];
    let ProductQID_iUID = row["ProductQID_iUID"];
    let BatchExpiredDate = row["BatchExpiredDate"];
    let BatchLot = row["BatchLot"];
    let BatP_ID = row["BatP_ID"];
    let UomQID_Name = row["UomQID_Name"];
    let PackageQID_Name = row["PackageQID_Name"];
    //let iAccountQID = row["iAccountQID"];

    //$('#inputhiddeniAccountQID').val(iAccountQID);
    $('#inputhiddenRep').val(RepQID);
    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddenTransactionProduct').val(SID);
    $('#inputhiddenImpactWarehouse').val(ImpactWarehouseQID);
    $('#inputhiddenImpact').val(Impact);
    $('#inputhiddenProduct').val(ProductQID_Name);
    $('#inputhiddenPackageQID_Name').val(PackageQID_Name);
    $('#inputhiddenUomQID_Name').val(UomQID_Name);
    $('#inputhiddenUomQuantity').val(UomQuantity);
    $('#inputhiddenPackageQuantity').val(PackageQuantity);
    $('#inputhiddenProductQID').val(ProductQID);
    $('#hiddeninputBarcode').val(BarCode);
    $('#labelExpiredDate').text(BatchExpiredDate);
    $('#inputhiddenProductiUID').val(ProductQID_iUID);
    $('#inputhiddenBatchLot').val(BatchLot);

    //$('#labelBalancedetail').val(OnHand);
    //$('#labelBalanceLocaldetail').val(LocalOnHand);

    selectProductCheck(ProductQID);
    //if (UsingBarcode === 'true') { $('#div-labelProductQID').show();}
    //else { $('#div-labelProductQID').remove();}

    jQuery('#reqValueQIDLbl').addClass(["d-none"]);
    //$("#labelBalancedetail").removeClass(["d-none"]);
    //$("#labelBalanceLocaldetail").removeClass(["d-none"]);   

    $('#inputValueSeries').val(ValueSeries);
    $('#inputOriginNumber').val(OriginNumber);
    //$('#inputExpiredDate').val(BatchExpiredDate);
    //$("#inputExpiredDate").on('dp.change', function (e) {
    //    $(this).val(ExpiredDate);
    //});
    $('#inputQuantity').val(Quantity);
    $('#inputUnitCost').val(UnitCost);
    $('#inputExtraCost').val(ExtraCost);

    standardDetailDiv.find('#textareaDetailNotes').val(Notes);

    if (ValueQID !== '' && ValueSeries !== '') $("#divCheckExtention").removeClass(["d-none"]);
    else { $("#divCheckExtention").addClass(["d-none"]); }
    if (CopySID !== '' && OriginNumber !== '') $("#divCheckOrginNo").removeClass(["d-none"]);
    else { $("#divCheckOrginNo").addClass(["d-none"]); }
    if (DetailBatchQID !== '' && BatchSID !== '') $("#divCheckBatch").removeClass(["d-none"]);
    else { $("#divCheckBatch").addClass(["d-none"]); }
    hideDetailLbls();

    jQuery('#labelSIDdetail').text(SID);
    jQuery('#labelProductQIDdetail').text(ProductQID);
    jQuery('#labelKitQIDdetail').text(KitQID);
    jQuery('#labelRootQIDdetail').text(RootQID);
    jQuery('#labelUomQIDdetail').text(UomQID);
    jQuery('#labelPackageQIDdetail').text(PackageQID);
    jQuery('#labelCopySIDdetail').text(CopySID);
    jQuery('#labelExtensionQIDdetail').text(ExtensionQID);
    jQuery('#labelValueQIDdetail').text(ValueQID);
    jQuery('#labelBatchSIDdetail').text(BatchSID);
    //jQuery('#labelBalancedetail').text(OnHand);
    //jQuery('#labelBalanceLocaldetail').text(LocalOnHand);


    if (KitQID === '')
        jQuery('#labelKitQIDdetail').text(EmptyLbl);
    if (RootQID === '')
        jQuery('#labelRootQIDdetail').text(EmptyLbl);
    if (UomQID === '')
        jQuery('#labelUomQIDdetail').text(EmptyLbl);
    if (PackageQID === '')
        jQuery('#labelPackageQIDdetail').text(EmptyLbl);
    if (CopySID === '')
        jQuery('#labelCopySIDdetail').text(EmptyLbl);
    if (ExtensionQID === '')
        jQuery('#labelExtensionQIDdetail').text(EmptyLbl);
    if (ValueQID === '')
        jQuery('#labelValueQIDdetail').text(EmptyLbl);
    if (BatchSID === '')
        jQuery('#labelBatchSIDdetail').text(EmptyLbl);

}

function ViewDetailSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let CategoryQID = row["CategoryQID"];
    let CopySID = row["CopySID"];
    let ValueQID = row["ValueQID"];
    let BatchSID = row["BatchSID"];
    let DetailBatchQID = row["BatchQID"]; 
    //let BatchExpiredDate = row["BatchExpiredDate"];
    let BatchLot = row["BatchLot"];
    let BatchQID_iUID = row["BatchQID_iUID"];
    let BatchQID_iVID = row["BatchQID_iVID"];
    let LocalOnHand = row["LocalOnHand"];

    let ProductQID_Name = row["ProductQID_Name"];
    let ProductQID_iUID = row["ProductQID_iUID"];
    //let CategoryQID_Description = row["CategoryQID_Description"];
    let CopySID_OriginNumber = row["CopySID_OriginNumber"];
    let ValueQID_Name = row["ValueQID_Name"];
    let DetailBatchQID_Description = row["BatchQID_Description"];
    let BatchSID_Description = row["BatchSID_Description"];
    let BatchExpiredDate = row.BatchExpiredDate;
    let BatchExpiredDateSplit = BatchExpiredDate;
    let d = BatchExpiredDateSplit.split("-");
    let BatchExpiredDateNewForm = d[0] + '.' + d[1] + '.' + d[2];

    $('#labelExpiredDate').text(BatchExpiredDateNewForm);

    let productoption = '<option id="selectedProductOption" value="' + ProductQID + '" disapled>' + ProductQID_iUID + ' - ' + ProductQID_Name  + '</option>\n';
    jQuery('#SelectProduct').append(productoption);
    jQuery('#SelectProduct').val(ProductQID);
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    if (CategoryQID !== '') {
        //let productcategoryoption = '<option id="selectedproductcategoryOption" value="' + CategoryQID + '>' + CategoryQID_Description + '</option>\n';
        let productcategoryoption = '<option id="selectedproductcategoryOption" value="' + CategoryQID + '</option>\n';
        jQuery('#SelectProductCategory').append(productcategoryoption);
        jQuery('#SelectProductCategory').val(CategoryQID);
        $("#SelectProductCategory").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (CopySID !== '') {
        let copyoption = '<option id="selectedCopySIDOption" value="' + CopySID + '" disapled>' + CopySID_OriginNumber + '</option>\n';
        jQuery('#SelectCopy').append(copyoption);
        jQuery('#SelectCopy').val(CopySID);
        $("#SelectCopy").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (ValueQID !== '') {
        let valueoption = '<option id="selectedValueOption" value="' + ValueQID + '" disapled>' + ValueQID_Name + '</option>\n';
        jQuery('#SelectValue').append(valueoption);
        jQuery('#SelectValue').val(ValueQID);
        $("#SelectValue").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
     
    if (DetailBatchQID !== '') {
        //let BatchProductoption = '<option id="selectedBatchSIDOption" value="' + DetailBatchQID + ',' + BatchSID + '"disapled>' + BatchQID_iUID + '-(' + BatchQID_iVID + ')' + BatchLot + '-(' + BatchExpiredDateNewForm + ')' + '</option>\n';
        let BatchProductoption = '<option id="selectedBatchSIDOption" value="' + DetailBatchQID + ',' + BatchSID + '"disapled>' + BatchLot + ' - (' + BatchExpiredDateNewForm + ')' + ' -(' + LocalOnHand + ') / ' + BatchQID_iUID + ' -(' + BatchQID_iVID + ')' + '</option>\n';
        jQuery('#SelectBatchProduct').append(BatchProductoption)
        jQuery('#hiddenSelectBatchProduct').val(DetailBatchQID + ',' + BatchSID).trigger('change');
        $("#SelectBatchProduct").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
        ShowBalances();
    }
    else {
        selectBatchSIDCommands();
    }
        //$("#SelectBatchProduct").select2().on('select2:select', function (evt) {
        //    $(this).attr("title", $(this).val());
        //});
    //}

    //if (DetailBatchQID !== '') {
    //    let batchdetailoption = '<option id="selectedbatchdetailoptionOption" value="' + DetailBatchQID + '" disapled>' + DetailBatchQID_Description + '</option>\n';
    //    jQuery('#SelectDetailBatch').append(batchdetailoption);
    //    jQuery('#SelectDetailBatch').val(DetailBatchQID);
    //    $("#SelectDetailBatch").select2().on('select2:select', function (evt) {
    //        $(this).attr("title", $(this).val());
    //    });
    //}
    //$("#labelBalancedetail").removeClass(["d-none"]);
    //$("#labelBalanceLocaldetail").removeClass(["d-none"]);

}

function viewDetailTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }


    let TransactioniQID = $('#inputhiddenTransaction').val();
    let ObjectName = '[iWrm].[Transactions]';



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
            langDiv.find('#textareaDetailNotes').val(DataText);

    }


}


//inhertance
function ConfirmTransaction(confirmArgu) {
    if (confirmArgu === true || confirmArgu === 'True') {
        $("#btnIsConfirmed").removeClass(["btn-info"]);
        $("#btnIsConfirmed").addClass(["btn-dark"]);
        $("#btnIsConfirmed").attr("disabled", "true");
        $("#btnIsConfirmed").text('Unconfirm');

        $(".modal-footer #btnSave").attr("disabled", "true");
        $(".modal-footer #btnSaveContinue").attr("disabled", "true");
        $(".modal-footer #btnSave-New").attr("disabled", "true");
        $(".modal-footer #btnDelete").attr("disabled", "true");

        $("#modal-footer-detail #btnSave-detail").attr("disabled", "true");
        $("#modal-footer-detail #btnSaveContinue").attr("disabled", "true");
        $("#modal-footer-detail #btnSave-New-detail").attr("disabled", "true");
        $("#modal-footer-detail #btnDelete-detail").attr("disabled", "true");

        $("#SelectWarehouse").attr("disabled", "true");
        $("#SelectImpactQID").attr("disabled", "true");
        $("#SelectImpactWarehouse").attr("disabled", "true");
        $("#SelectProduct").attr("disabled", "true");


        $("#buttonAddDef-keyword").attr("disabled", "true");
        $("#buttonAddDef").attr("disabled", "true");
    }
    if (confirmArgu === false || confirmArgu === 'False') {
        $("#btnIsConfirmed").removeClass(["btn-dark"]);
        $("#btnIsConfirmed").addClass(["btn-info"]);
        $("#btnIsConfirmed").removeAttr("disabled");
        $("#btnIsConfirmed").text('Confirm');

        $(".modal-footer #btnSave").removeAttr("disabled");
        $(".modal-footer #btnSaveContinue").removeAttr("disabled");
        $(".modal-footer #btnSave-New").removeAttr("disabled");
        $(".modal-footer #btnDelete").removeAttr("disabled");

        $("#modal-footer-detail #btnSave-detail").removeAttr("disabled");
        $("#modal-footer-detail #btnSaveContinue").removeAttr("disabled");
        $("#modal-footer-detail #btnSave-New-detail").removeAttr("disabled");
        $("#modal-footer-detail #btnDelete-detail").removeAttr("disabled");

        $("#SelectWarehouse").removeAttr("disabled");
        $("#SelectImpactQID").removeAttr("disabled");
        $("#SelectImpactWarehouse").removeAttr("disabled");
        $("#SelectProduct").removeAttr("disabled");


        $("#buttonAddDef-keyword").removeAttr("disabled");
        $("#buttonAddDef").removeAttr("disabled");

    }
}

function checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed) {
    if (ExtraCost === 'True') {
        $("#labelExtraCost").addClass(["border-success"]);
        $("#labelExtraCost").addClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-secondary"]);
        $("#labelExtraCost").removeClass(["text-secondary"]);

    }
    else {
        $("#labelExtraCost").removeClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-success"]);
        $("#labelExtraCost").addClass(["border-secondary"]);
        $("#labelExtraCost").addClass(["text-secondary"]);

    }
    if (UnitCost === 'True') {
        $("#labelUnitCost").removeClass(["text-secondary"]);
        $("#labelUnitCost").removeClass(["border-secondary"]);
        $("#labelUnitCost").addClass(["text-success"]);
        $("#labelUnitCost").addClass(["border-success"]);

    }
    else {
        $("#labelUnitCost").addClass(["text-secondary"]);
        $("#labelUnitCost").addClass(["border-secondary"]);
        $("#labelUnitCost").removeClass(["text-success"]);
        $("#labelUnitCost").removeClass(["border-success"]);

    }
    if (ChangeDateTime === 'True') {
        $("#labelChangeDateTime").removeClass(["text-secondary"]);
        $("#labelChangeDateTime").removeClass(["border-secondary"]);
        $("#labelChangeDateTime").addClass(["text-success"]);
        $("#labelChangeDateTime").addClass(["border-success"]);
    }
    else {
        $("#labelChangeDateTime").addClass(["text-secondary"]);
        $("#labelChangeDateTime").addClass(["border-secondary"]);
        $("#labelChangeDateTime").removeClass(["text-success"]);
        $("#labelChangeDateTime").removeClass(["border-success"]);
    }
    if (IsDeleted === 'True') {
        $("#labelIsDeleted").addClass(["text-danger"]);
        $("#labelIsDeleted").addClass(["border-danger"]);
        $("#labelIsDeleted").removeClass(["text-secondary"]);
        $("#labelIsDeleted").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsDeleted").removeClass(["text-danger"]);
        $("#labelIsDeleted").removeClass(["border-danger"]);
        $("#labelIsDeleted").addClass(["text-secondary"]);
        $("#labelIsDeleted").addClass(["border-secondary"]);
    }
    if (IsClosed === 'True') {
        $("#labelIsClosed").addClass(["text-dark"]);
        $("#labelIsClosed").addClass(["border-dark"]);
        $("#labelIsClosed").removeClass(["text-secondary"]);
        $("#labelIsClosed").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsClosed").removeClass(["text-dark"]);
        $("#labelIsClosed").removeClass(["border-dark"]);
        $("#labelIsClosed").addClass(["text-secondary"]);
        $("#labelIsClosed").addClass(["border-secondary"]);
    }
}

function checkEssentialFields() {
    if (jQuery('#SelectWarehouse').val() !== '' && jQuery('#SelectImpactQID').val() !== '') {
        $(".modal-footer #btnSave").removeAttr("disabled");
        $(".modal-footer #btnSaveContinue").removeAttr("disabled");
        $(".modal-footer #btnSave-New").removeAttr("disabled");
        $(".modal-footer #btnIsConfirmed").removeAttr("disabled");
    }
    else {
        $(".modal-footer #btnSave").attr("disabled", "true");
        $(".modal-footer #btnSaveContinue").attr("disabled", "true");
        $(".modal-footer #btnSave-New").attr("disabled", "true");
        $(".modal-footer #btnIsConfirmed").attr("disabled", "true");
    }
    if ($('#inputhiddenTransaction').val() !== '') { $(".modal-footer #btnDelete").removeAttr("disabled"); }
    else { $(".modal-footer #btnDelete").attr("disabled", "true"); }
}

//Filters
//filterWarehouseQID
function filterWarehouseCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    //var argument = [];
    //argument.push('');//iQID
    //argument.push('');//WarehouseQID
    //argument.push('');//TypeQID
    //argument.push('');//ClassQID
    //argument.push('');//CategoryQID
    //argument.push('');//DegreeQID
    //let KeeperQID = $('#inputhiddenKeeper').val();
    //argument.push(KeeperQID);//KeeperQID
    //argument.push('');//Top
    //argument.push('');//Where
    //argument.push('');//Keyword
    //argument.push('Order By Name ASC');//Order

    //var data = { Credential: arr, Data: argument };
    //var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_TrWarehouses_Sp_Qry";

    var argument = [];
    argument.push('');//WarehouseQID 
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By WarehouseQID_Name ASC');//Order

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
                initWarehouseFilter(response.d);
                jQuery('#loadWarehouseFilter').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByWarehouse", "before");
            }
        });


}

function initWarehouseFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByWarehouse", "before");
        return;
    }

    let warehousefilter = '<optgroup id="optgroupwarehousefilter" label="Warehouse Keeper List">\n';

    if (rows.iData.length === 0) {
        warehousefilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let WarehouseQID = row["WarehouseQID"];
        let KeeperQID = row["KeeperQID"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        warehousefilter += '<option value="' + WarehouseQID + '">' + WarehouseQID_Name + '</option>\n';
    }
    warehousefilter += '</optgroup>';
    jQuery('#FilterByWarehouse').append(warehousefilter);
}

//filterImpactQID
function filterImpactCommands() {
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
    argument.push('');//RepQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    //let KeeperQID = $('#inputhiddenKeeper').val();
    //argument.push(KeeperQID);//KeeperQID
    //argument.push('');//KeeperQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                initImpactFilter(response.d);
                jQuery('#loadImpactFilter').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByImpactQID", "before");
            }
        });


}

function initImpactFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByImpactQID", "before");
        return;
    }

    let impactfilter = '<optgroup id="optgroupimpactfilter" label="Impact List">\n';

    if (rows.iData.length === 0) {
        impactfilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ImpactName = row["Name"];
        impactfilter += '<option value="' + iQID + '">' + ImpactName + '</option>\n';
    }
    impactfilter += '</optgroup>';
    jQuery('#FilterByImpactQID').append(impactfilter);
}

//filterKeeperQID
function filterKeeperCommands() {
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
                initKeeperFilter(response.d);
                jQuery('#loadKeeperFilter').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByKeeper", "before");
            }
        });
}

function initKeeperFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByKeeper", "before");
        return;
    }

    let keeperoption = '<optgroup id="optgroupkeeperoptions" label="Keeper List">\n';

    if (rows.iData.length === 0) {
        keeperoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID = row["ContactQID"];
        let iUID = row["iUID"];
        let KeeperName = row["ContactQID_Name"];
        keeperoption += '<option value="' + iQID + '">' + KeeperName + '</option>\n';
    }
    keeperoption += '</optgroup>';
    jQuery('#FilterByKeeper').append(keeperoption);
}

//filterProductQID
function filterProductCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadProductFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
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

    let where = 'IsAllowed = 1';
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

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
                initProductFilterCommands(response.d);
                jQuery('#loadProductFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByProduct", "before");
            }
        });


}

function initProductFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupproductfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByProduct", "before");
        return;
    }

    let productoption = '<optgroup id="optgroupproductfiltersoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ProductName = row["Name"];
        let iUID = row["iUID"];
        productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#FilterByProduct').append(productoption);

}

function filterGranteeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //jQuery('#selectedgranteeoption').remove();
    //jQuery('#optgroupgranteeoptions').remove();

    //let grantee = jQuery('#SelectGrantee').val();

    //if (grantee !== 'Load') {
    //    return;
    //}

    //jQuery('#loadgranteeoption').remove();
    jQuery('#loadGranteeFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);



    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID

    //let ImpRep = $('#SelectImpactQID').val();
    //let ImpRepSplit = ImpRep.split(',');
    ////let ImpactQID = ImpRepSplit[0];
    //let RepQID = ImpRepSplit[1];
    //if (RepQID === null || RepQID === "undefined" || RepQID === "Select" || RepQID === "") {
    //    argument.push('');//RepQID
    //}
    //else {
        argument.push('');//RepQID
   // }

    argument.push('');//Top
    argument.push('REPQID IN (\'B62B1F6B-456C-4D59-9616-692B5606FD88\',\'38921B72-4F69-4483-8C27-82BA1AA72494\',\'435A74F4-547F-4817-8356-86E4DA4392AF\',\'D21DF876-0065-4F7C-8885-C00073E7BF6A\')');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_SelectCommands_Sp_Qry";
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
                initGranteeFilterCommands(response.d);
                jQuery('#loadGranteeFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByGranteeQID", "before");
            }
        });


}

function initGranteeFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupgranteeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByGranteeQID", "before");
        return;
    }

    let granteeoption = '<optgroup id="optgroupgranteeoptions" label="Grantee List">\n';

    if (rows.iData.length === 0) {
        granteeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GranteeName = row["Name"];
        granteeoption += '<option value="' + iQID + '">' + GranteeName + '</option>\n';
    }
    granteeoption += '</optgroup>';
    jQuery('#FilterByGranteeQID').append(granteeoption);
}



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

    //argument.push('');//iQID
    //argument.push('');//WarehouseQID
    //argument.push('');//TypeQID
    //argument.push('');//ClassQID
    //argument.push('');//CategoryQID
    //argument.push('');//DegreeQID
    //let KeeperQID = $('#inputhiddenKeeper').val();
    //argument.push(KeeperQID);//KeeperQID
    ////argument.push('');//KeeperQID
    //argument.push('');//Top
    //argument.push('');//Where
    //argument.push('');//Keyword
    //argument.push('Order By Name ASC');//Order

    //var data = { Credential: arr, Data: argument };
    //var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_TrWarehouses_Sp_Qry";

    argument.push('');//WarehouseQID 
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By WarehouseQID_Name ASC');//Order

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
        let WarehouseQID = row["WarehouseQID"];
        let KeeperQID = row["KeeperQID"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        warehouseoption += '<option value="' + WarehouseQID + '">' + WarehouseQID_Name + '</option>\n';
    }
    warehouseoption += '</optgroup>';
    jQuery('#SelectWarehouse').append(warehouseoption);
}

//ImpactWarehouseQID
function ImpactWarehouseSelectLoad() {
    $('#divImpactWarehouse').removeClass(["d-none"]);
    $('#hidefromspan').removeClass(["d-none"]);
    $('#hidetospan').removeClass(["d-none"]);
    $('#ImpactWarehouseException').val(true); 
    selectImpactWarehouseCommands();
}

function selectImpactWarehouseCommands() {
    jQuery('#divMessage').remove(); 
    jQuery('#divShowProgress').remove();

    let impactWarehouse = jQuery('#SelectImpactWarehouse').val();

    if (impactWarehouse !== 'Load') {
        return;
    }

    jQuery('#loadImpactWarehouseOption').remove();

    jQuery('#loadImpactWarehouse').removeClass(["d-none"]);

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
    var srv = "/iServices/Core/WRM/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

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
                initImpactWarehouseCommands(response.d);
                jQuery('#loadImpactWarehouse').addClass(["d-none"]);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectImpactWarehouse", "before");
            }
        });


}

function initImpactWarehouseCommands(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectImpactWarehouse", "before");
        return;
    }

    let impactwarehouseoption = '<optgroup id="optgroupimpactwarehouseoptions" label="Impact Warehouse List">\n';

    if (rows.iData.length === 0) {
        impactwarehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let impactrow = rows.iData[z];
        let impactiQID = impactrow["iQID"];
        let impactiUID = impactrow["iUID"];
        let impactWarehouseName = impactrow["Name"];
        impactwarehouseoption += '<option value="' + impactiQID + '">' + impactWarehouseName + '</option>\n';
    }
    jQuery('#SelectImpactWarehouse').append(impactwarehouseoption);
}
function checkWarehouses() {
    if ($('#SelectImpactWarehouse').val() === $('#SelectWarehouse').val()) {
        $("#warningImpactWarehouseQIDLbl").removeClass(["d-none"]);
    }
    else {
        $("#warningImpactWarehouseQIDLbl").addClass(["d-none"]);
    }
}

//ImpactQID
function selectImpactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let ImpRep = jQuery('#SelectImpactQID').val();


    if (ImpRep !== 'Load') {
        return;
    }

    //jQuery('#loadimpactoption').remove();

    jQuery('#loadImpact').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//RepQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_TrTransaction_Impact_Sp_Qry";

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
                initImpactCommands(response.d);
                jQuery('#loadImpact').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectImpactQID", "before");
            }
        });


}

function initImpactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectImpactQID", "before");
        return;
    }

    //jQuery('#optgroupimpactoptions').remove();
    let impactoption = '<optgroup id="optgroupimpactoptions" label="Impact List">\n';

    if (rows.iData.length === 0) {
        impactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let RepQID = row["RepQID"];
        let iUID = row["iUID"];
        let ImpactName = row["Name"];
        // ImpactName += '(' + iUID + ')'
        impactoption += '<option value="' + iQID + ',' + RepQID + '">' + ImpactName + '</option>\n';
    }
    impactoption += '</optgroup>';
    jQuery('#SelectImpactQID').append(impactoption);
}

//Impact
function GetImpact(ImpRep) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ImpRepSplit = ImpRep.split(',');
    let iQID = ImpRepSplit[0];
    let RepQID = ImpRepSplit[1];

    if (iQID === '' || iQID === 'Load')
        return;

    var argument = [];
    argument.push(iQID);//iQID
    argument.push('');//RepQID
    argument.push('');//TypeQID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                setImpactValue(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectImpactQID", "before");
            }
        });


}

function setImpactValue(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectImpactQID", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let Impact = row["Impact"];
    let RepQID = row["RepQID"];
    let ExtraCost = row["ExtraCost"];
    let UnitCost = row["UnitCost"];
    let ChangeDateTime = row["ChangeDateTime"];

    $('#inputhiddenImpact').val(Impact);
    checkImpact(Impact);

    $('#inputhiddenRep').val(RepQID);
    jQuery('#labelRepQID').text(RepQID);

    checkImpactBoolean(ExtraCost, UnitCost, ChangeDateTime);

}

function checkImpact(impactArgu) {
    if (impactArgu === 'J0C' || impactArgu === 'K0R') {
        $("#divReserveEndDateTime").removeClass(["d-none"]);
    }
    else { $("#divReserveEndDateTime").addClass(["d-none"]); }
    if (impactArgu === 'K0R' && jQuery("#inputReserveEndDateTime").val() === '') {
        $("#reqReserveEndDateTimeLbl").removeClass(["d-none"]);
    }
    else { $("#reqReserveEndDateTimeLbl").addClass(["d-none"]); }
    if (impactArgu === 'ES0' || impactArgu === 'FU0') {
        $("#divImpactWarehouse").removeClass(["d-none"]);
        $("#hidefromspan").removeClass(["d-none"]);
        $("#hidetospan").removeClass(["d-none"]);
        $("#reqImpactWarehouseQIDLbl").removeClass(["d-none"]);
        checkWarehouses();
    }
    else {
        $("#divImpactWarehouse").addClass(["d-none"]);
        $("#hidefromspan").addClass(["d-none"]);
        $("#hidetospan").addClass(["d-none"]);
        $("#reqImpactWarehouseQIDLbl").addClass(["d-none"]);
    }

    if (impactArgu === 'D0A') {
        $("#divSelectBatch").removeClass(["d-none"]);
    }
    else {
        $("#divSelectBatch").addClass(["d-none"]);
    }
    //let LocalOnHand = $('#labelBalanceLocaldetail').val();
    //let Quantity = $('#inputQuantity').val();
    //if ((impactArgu === 'J0S' || impactArgu === 'FU0') && (Quantity >= LocalOnHand)) {
    //    AlertDissmissalText('Couldn\'t complete Transaction, Please check your Balance first...!', "Danger", "#divTransactionProducts", "before");
    //    return;
    //}
}

function checkImpactBoolean(ExtraCost, UnitCost, ChangeDateTime) {

    if (ExtraCost === 'True') {
        $("#divExtraCost").removeClass(["d-none"]);
        $("#labelExtraCost").addClass(["border-success"]);
        $("#labelExtraCost").addClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-secondary"]);
        $("#labelExtraCost").removeClass(["text-secondary"]);
    }
    else {
        $("#divExtraCost").addClass(["d-none"]);
        $("#labelExtraCost").removeClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-success"]);
        $("#labelExtraCost").addClass(["border-secondary"]);
        $("#labelExtraCost").addClass(["text-secondary"]);

    }
    if (UnitCost === 'True') {
        $("#divUnitCost").removeClass(["d-none"]);
        $("#labelUnitCost").removeClass(["text-secondary"]);
        $("#labelUnitCost").removeClass(["border-secondary"]);
        $("#labelUnitCost").addClass(["text-success"]);
        $("#labelUnitCost").addClass(["border-success"]);

    }
    else {
        $("#divUnitCost").addClass(["d-none"]);
        $("#labelUnitCost").addClass(["text-secondary"]);
        $("#labelUnitCost").addClass(["border-secondary"]);
        $("#labelUnitCost").removeClass(["text-success"]);
        $("#labelUnitCost").removeClass(["border-success"]);

    }
    if (ChangeDateTime === 'True') {
        $("#labelChangeDateTime").removeClass(["text-secondary"]);
        $("#labelChangeDateTime").removeClass(["border-secondary"]);
        $("#labelChangeDateTime").addClass(["text-success"]);
        $("#labelChangeDateTime").addClass(["border-success"]);
        $("#inputDateTime").removeAttr("disabled");
        $("#inputTime").removeAttr("disabled");
    }
    else {
        $("#labelChangeDateTime").addClass(["text-secondary"]);
        $("#labelChangeDateTime").addClass(["border-secondary"]);
        $("#labelChangeDateTime").removeClass(["text-success"]);
        $("#labelChangeDateTime").removeClass(["border-success"]);
        $("#inputDateTime").attr("disabled", "true");
        $("#inputTime").attr("disabled", "true");
    }
}

//Clear
function deactivateBoolieans(booleanvalue) {
    if (booleanvalue === false) {
        $("#labelExtraCost").removeClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-success"]);
        $("#labelExtraCost").addClass(["border-secondary"]);
        $("#labelExtraCost").addClass(["text-secondary"]);

        $("#labelUnitCost").removeClass(["text-success"]);
        $("#labelUnitCost").removeClass(["border-success"]);
        $("#labelUnitCost").addClass(["text-secondary"]);
        $("#labelUnitCost").addClass(["border-secondary"]);

        $("#labelChangeDateTime").removeClass(["text-success"]);
        $("#labelChangeDateTime").removeClass(["border-success"]);
        $("#labelChangeDateTime").addClass(["text-secondary"]);
        $("#labelChangeDateTime").addClass(["border-secondary"]);
        $("#labelIsDeleted").removeClass(["text-danger"]);
        $("#labelIsDeleted").removeClass(["border-danger"]);
        $("#labelIsDeleted").addClass(["text-secondary"]);
        $("#labelIsDeleted").addClass(["border-secondary"]);
        $("#labelIsClosed").removeClass(["text-dark"]);
        $("#labelIsClosed").removeClass(["border-dark"]);
        $("#labelIsClosed").addClass(["text-secondary"]);
        $("#labelIsClosed").addClass(["border-secondary"]);
    }
}

function clearForm() {
    jQuery('#searchSourceTransaction').val('');
    jQuery('#inputhiddenSourceWarehouseQID').val('');
    jQuery('#inputhiddenSourceQID').val('');
    jQuery('#inputST_IUID').val('');
    jQuery('#inputST_Description').val('');
    jQuery('#inputST_Grantee').val('');
    jQuery('#inputST_Warehouse').val('');
    jQuery('#inputST_Impact').val('');
    jQuery('#inputST_ImpactWarehouse').val('');

    $('#fileUploadContianer').html('');


    $("#detailTab").addClass(["disabled"]);
    $("#sourceTrxTab").addClass(["disabled"]);
    $("#filesTab").addClass(["disabled"]);
    $(".modal-footer #btnSaveContinue").removeAttr("disabled");
    $(".modal-footer #btnSave-New").removeAttr("disabled");
    $(".modal-footer #btnIsConfirmed").removeAttr("disabled");

    $("#divReserveEndDateTime").addClass(["d-none"]);
    $("#divImpactWarehouse").addClass(["d-none"]);
    $("#hidefromspan").addClass(["d-none"]);
    $("#hidetospan").addClass(["d-none"]);    
    $("#divSelectBatch").addClass(["d-none"]);
    $('#ImpactWarehouseException').val(false); 

    //$("#divGranteeQID").addClass(["d-none"]);

    $('#inputhiddenTransactionID').val('');
    $('#labeliUID').text('iUID');
    jQuery('#inputDateTime').val('');
    jQuery('#inputTime').val('');
    $("#inputDateTime").attr("disabled", "true");
    $("#inputTime").attr("disabled", "true");
    jQuery("#inputReserveEndDateTime").val('');
    jQuery("#inputReserveEndTime").val('');

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaDescription').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#textareaDescription').val('');
    }

    jQuery('#SelectWarehouse').val($("#SelectWarehouse option:first").val());
    $("#SelectWarehouse").trigger('change');
    jQuery('#selectedWarehouseOption').remove();

    jQuery('#SelectImpactWarehouse').val($("#SelectImpactWarehouse option:first").val());
    $("#SelectImpactWarehouse").trigger('change');
    jQuery('#selectedImpactWarehouseOption').remove();


    jQuery('#selectedimpactoption').remove();
    jQuery('#optgroupimpactoptions').remove();

    jQuery('#SelectBatch').val($("#SelectBatch option:first").val());
    $("#SelectBatch").trigger('change');
    jQuery('#selectedBatchOption').remove();


    jQuery('#SelectGrantee').val($("#SelectGrantee option:first").val());
    $("#SelectGrantee").trigger('change');
    jQuery('#selectedgranteeoption').remove();
    ////jQuery('#SelectGrantee').val($("#SelectGrantee option:first").val());
    ////$("#SelectGrantee").trigger('change');
    //jQuery('#SelectGrantee').val('');
    //$("#SelectGrantee").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
    //jQuery('#selectedgranteeoption').remove();
    //jQuery('#optgroupgranteeoptions').remove();

    ConfirmTransaction(false);
    deactivateBoolieans(false);

    $('#inputhiddenWarehouse').val('');
    $('#inputhiddenTransaction').val('');

    $('#inputReferenceModule').val('');
    $('#inputReferenceID').val('');
    $('#inputReferenceDate').val('');
}

function clearDetailForm() {
    //$("#divUnitCost").addClass(["d-none"]);
    //$("#divExtraCost").addClass(["d-none"]);
    $("#divCheckExtention").addClass(["d-none"]);
    $("#divCheckOrginNo").addClass(["d-none"]);
    $("#divCheckBatch").addClass(["d-none"]);
    $("#labelBalancedetail").text(0);
    $("#labelBalanceLocaldetail").text(0);

    $('#inputValueSeries').val('');
    $('#inputOriginNumber').val('');
    $('#inputExpiredDate').val('');
    //$('#hiddenSelectBatchProduct').val('');
    //$('#labelExpiredDate').val('');
    $('#inputQuantity').val(1);
    $('#inputUnitCost').val(0);
    $('#inputExtraCost').val(0);
    $('#UsingBarcode').val(false);


    jQuery('#reqValueQIDLbl').removeClass(["d-none"]);
    jQuery('#reqCopySIDLbl').removeClass(["d-none"]);
    jQuery('#reqBatchSIDLbl').removeClass(["d-none"]);

    //$('#div-labelProductQID').remove();

    var standardDetailDiv = jQuery('#DataTabStandarddetail');
    standardDetailDiv.find('#textareaDetailNotes').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DetailDataTab');
        langDiv.find('#textareaDetailNotes').val('');
    }

    //jQuery('#SelectProduct').val($("#SelectProduct option:first").val());
    //$("#SelectProduct").trigger('change');
    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedProductOption').remove();
    //jQuery('#optgroupproductoptions').remove();
    jQuery('#searchedProductOption').remove();

    //$("#SelectProductCategory").val($("#SelectProductCategory option:first").val());
    //$("#SelectProductCategory").trigger('change');
    jQuery('#SelectProductCategory').val('');
    $("#SelectProductCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedproductcategoryOption').remove();
    jQuery('#optgroupproductcategoryoptions').remove();

    jQuery('#SelectValue').val('');
    $("#SelectValue").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedValueOption').remove();

    jQuery('#SelectCopy').val('');
    $("#SelectCopy").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedCopySIDOption').remove();

    jQuery('#SelectBatchProduct').val('');
    $("#SelectBatchProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedBatchSIDOption').remove();


    jQuery('#SelectDetailBatch').val('');
    $("#SelectDetailBatch").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedDetailBatchOption').remove();



    $('#inputhiddenTransactionProduct').val('');
    
    $('#inputhiddenProduct').val('');
    $('#inputhiddenExtention').val('');
}

function clearFilters() {
    $('#inputSearch').val('');

    jQuery('#FilterByKeeper').val($("#FilterByKeeper option:first").val());
    $("#FilterByKeeper").trigger('change');
    jQuery('#selectedkeeperoption').remove();
    //jQuery('#optgroupkeeperoptions').remove();


    jQuery('#FilterByWarehouse').val($("#FilterByWarehouse option:first").val());
    $("#FilterByWarehouse").trigger('change');
    jQuery('#selectedwarehousefilter').remove();
    //jQuery('#optgroupwarehousefilter').remove();    


    jQuery('#FilterByImpactQID').val($("#FilterByImpactQID option:first").val());
    $("#FilterByImpactQID").trigger('change');
    jQuery('#selectedimpactfilter').remove();
    //jQuery('#optgroupimpactfilter').remove();

    jQuery('#FilterByProduct').val($("#FilterByProduct option:first").val());
    $("#FilterByProduct").trigger('change');
    jQuery('#selectedProductfilter').remove();
    //jQuery('#optgroupimpactfilter').remove();
    Transactions_Qry();
}

function hideDefLbls() {
    $("#warningImpactWarehouseQIDLbl").addClass(["d-none"]);
    $("#reqImpactWarehouseQIDLbl").addClass(["d-none"]);
    $("#reqReserveEndDateTimeLbl").addClass(["d-none"]);
    //$("#reqGranteeLbl").addClass(["d-none"]);
}

function hideDetailLbls() {
    $("#reqValueQIDLbl").addClass(["d-none"]);
    $("#reqCopySIDLbl").addClass(["d-none"]);
    $("#reqDetailBatchQIDLbl").addClass(["d-none"]);
    $("#reqBatchSIDLbl").addClass(["d-none"]);
}

//init
function InitTransactions() {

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
                GetCurrentKeeper();
                $("#inputDateTime").attr("disabled", "true");
                $("#inputTime").attr("disabled", "true");
                jQuery('#divShowProgress').remove();
                selectBatchCommands2();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

//Show Balance
function ShowBalances() {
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

    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//Method
    argument.push('');//SID

    let UsingBarcode = $('#UsingBarcode').val();
    var ProductQID = '';
    if (UsingBarcode === 'true') {
        ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    else {
        ProductQID = $('#SelectProduct').val();
        if (ProductQID === '')
            ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }

     argument.push('');//ExtensionQID
    argument.push('');//ValueQID

    var Batch = jQuery('#hiddenSelectBatchProduct').val();
   
    if (Batch !== "Select Batch Product" && Batch !== "" && Batch !== null) {
        let BatchSplit = Batch.split(',', 2);
        var BatchQID = BatchSplit[0];
        var BatchSID = BatchSplit[1];
        argument.push(BatchQID);//BatchQID  
        //let BatchSID = jQuery('#SelectBatchProduct').val();
        argument.push(BatchSID);//BatchSID
    }
    else {
        BatchQID = '';
        BatchSID = '';
        argument.push(BatchQID);//BatchQID  
        argument.push(BatchSID);//BatchSID 
    }
   

    argument.push('');//RecentWarehouseQID
    argument.push('');//RecentTransactionQID
    argument.push('');//RecentSID 
    let Top = 'Top 1';
    argument.push(Top);//Top 
    argument.push('CAST(GETDATE() AS DATE) BETWEEN [FromDate] AND [ToDate]');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Balances.asmx/iWrm_Balances_Sp_Qry_Show";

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
                ShowB_OnHand(response.d);
                ShowLocalBalance();
                // $("#labelBalancedetail").removeClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDetailModal-tabs", "before");
            }
        });



}
function ShowB_OnHand(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#addDetailModal-tabs", "before");
        return;
    }

    if (rows.iData.length !== 1)
        $('#labelBalancedetail').text("0");

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let B_OnHand = row["OnHand"];
        $('#labelBalancedetail').text(B_OnHand);

    }

}

function ShowLocalBalance() {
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
    argument.push('');//YearQID    
    argument.push('');//PeriodQID
    let WarehouseQID = $('#inputhiddenWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID
    argument.push('');//Method
    argument.push('');//SID
    //let ProductQID = $('#SelectProduct').val();
    //argument.push(ProductQID);//ProductQID

    let UsingBarcode = $('#UsingBarcode').val();
    var ProductQID = '';
    if (UsingBarcode === 'true') {
        ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }
    else {
        ProductQID = $('#SelectProduct').val();
        if (ProductQID === '')
            ProductQID = $('#inputhiddenProductQID').val();
        argument.push(ProductQID);//ProductQID 4-7
    }

    argument.push('');//ExtensionQID
    argument.push('');//ValueQID

    let Batch = jQuery('#hiddenSelectBatchProduct').val();
    if (Batch !== "Select Batch Product" && Batch !== "" && Batch !== null) {
        let BatchSplit = Batch.split(',', 2);
        var BatchQID = BatchSplit[0];
        var BatchSID = BatchSplit[1];
        argument.push(BatchQID);//BatchQID  
        //let BatchSID = jQuery('#SelectBatchProduct').val();
        argument.push(BatchSID);//BatchSID
    }
    else {
        BatchQID = '';
        BatchSID = '';
        argument.push(BatchQID);//BatchQID  
        argument.push(BatchSID);//BatchSID 
    }



    //let BatchSplit = Batch.split(',', 2);
    //let BatchQID = BatchSplit[0];
    //let BatchSID = BatchSplit[1];   
    ////let BatchQID = jQuery('#SelectDetailBatch').val();
    //if (BatchQID === "Load" || BatchQID === "") {
    //    BatchQID = '';
    //    BatchSID = '';
    //    argument.push(BatchQID);//BatchQID  
    //    argument.push(BatchSID);//BatchSID  
    //}
    //argument.push(BatchQID);//BatchQID  
    ////let BatchSID = jQuery('#SelectBatchProduct').val();
    //argument.push(BatchSID);//BatchSID  
    argument.push('');//RecentWarehouseQID
    argument.push('');//RecentTransactionQID
    argument.push('');//RecentSID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('GETDATE() BETWEEN [FromDate] AND [ToDate]');//Where
    //argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    //let LB_OnHand = row["OnHand"];
    //$('#labelBalanceLocaldetail').val(LB_OnHand);
    //rows = '<p class="align-content-center" id="' + YearQID + '-OnHandField">' + OnHand + '-p">'; 

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Balances_Local.asmx/iWrm_LocalBalances_Qry_Show";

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
                ShowLB_LocalOnHand(response.d);
                //$("#labelBalanceLocaldetail").removeClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDetailModal-tabs", "before");
            }
        });


}
function ShowLB_LocalOnHand(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#addDetailModal-tabs", "before");
        return;
    }

    if (rows.iData.length !== 1)
        jQuery("#labelBalanceLocaldetail").text("0");
    else {
        let row = rows.iData[0];
        //let LocalOnHand = row["OnHand"];
        //jQuery("#labelBalanceLocaldetail").text(LocalOnHand);
        let LocalF_OnHand = row["ForecastOnHand"];
        jQuery("#labelBalanceLocaldetail").text(LocalF_OnHand);
    }


}

