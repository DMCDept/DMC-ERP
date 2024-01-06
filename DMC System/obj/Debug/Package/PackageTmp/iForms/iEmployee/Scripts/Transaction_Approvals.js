jQuery(window).ready(
    function () {
        $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
        $(".left-sidebar").attr("data-sidebarbg", "skin6");
        $(".logo-text").text("Employee");
        $(".dt-button").addClass("btn btn-info");
        initTransaction_Approvals();
    }
);

function initTransaction_Approvals() {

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
                Transaction_Approvals_Qry();
                filterWarehouseCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

//Reuest
function Transaction_Approvals_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#Transaction_ApprovalLoad").removeClass("d-none");
    var argument = [];
    
    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID); //WarehouseQID
    argument.push(''); //TransactionQID
    argument.push(''); //ApprovalQID
    let ContactQID = jQuery('#inputhiddenUser_ContactQID').val();
    argument.push(ContactQID); //ContactQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    let Where = "[Status] = 'P' AND TransactionQID in (SELECT [iQID] FROM [iWrm].[Transactions] where [iAccountQID] IS NOT NULL)";
    let CurrentDatefrom = $('#inputDatefromfilter').val();//Datefrom
    let CurrentDateTo = $('#inputDateTofilter').val();//DateTo
    if (!faltyValue(CurrentDatefrom)) {
        if (!faltyValue(Where))
            Where += ' AND CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
        else
            Where = 'CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
    }
    if (!faltyValue(CurrentDateTo)) {
        if (!faltyValue(Where))
            Where += ' AND CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
        else
            Where = 'CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
    }

    argument.push(Where);//Where
    argument.push(''); //Keyword
    argument.push('ORDER BY [DateTime] DESC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Approvals.asmx/iWrm_Transaction_Approvals_Sp_Qry";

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
                ShowTransaction_Approvals(response.d);
                ShowTransaction_ApprovalsResults(response.d);
                $("#Transaction_ApprovalLoad").addClass("d-none");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Approvals", "before");
            }
        });

}
function ShowTransaction_ApprovalsResults(result) {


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
        AlertDissmissalText(msg, cls, "#divTransaction_Approvals", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowTransaction_Approvals(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Approvals", "before");
        return;
    }
    jQuery('#tbodyTransactions').html('');

    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let WarehouseQID = row["WarehouseQID"];
        let TransactionQID = row["TransactionQID"];
        let ApprovalQID = row["ApprovalQID"];
        let ContactQID = row["ContactQID"];
        let Action = row["Action"];
        let Sequence = row["Sequence"];
        let DateTime = row["DateTime"];
        let Days = row["Days"];
        let ValidDateTime = row["ValidDateTime"];
        let Status = row["Status"];
        let Notes = row["Notes"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
        let ApprovalQID_Description = row["ApprovalQID_Description"];
        let iLangApprovalQID_Description = row["iLangApprovalQID_Description"];
        let ContactQID_Name = row["ContactQID_Name"];
        let iLangContactQID_Name = row["iLangContactQID_Name"];
        let TransactionQID_Description = row["TransactionQID_Description"];
        let iLangTransactionQID_Description = row["iLangTransactionQID_Description"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let iLangWarehouseQID_Name = row["iLangWarehouseQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + TransactionQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-ValidDateTimeField">' + ValidDateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-StatusField">' + Status + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-DaysField">' + Days + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + "|" + TransactionQID + "|" + ApprovalQID + '" onclick="Transactions_View(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-book"></i></a>';
        rowdetails += '<button id ="' + TransactionQID + '-delbtn" class="btn btn-warning btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + "|" + TransactionQID + "|" + ApprovalQID + '" onclick="Transactions_View(this.name,' + "'ApproveTrx'" + ');" data-target="#managmentModal" data-whatever="@mdo" type="button"><i class="ti-pencil"></i></button>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactions').append(rowdetails);
}

function Approve_Transaction(Status) {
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
    var Argu = jQuery('#inputhiddenTransaction').val();
    var Argus = Argu.split('|');
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let ApprovalQID = Argus[2];

    argument.push(WarehouseQID);//WarehouseQID     
    argument.push(TransactionQID);//TransactionQID   
    argument.push(ApprovalQID);//ApprovalQID   
    let ContactQID = jQuery('#inputhiddenUser_ContactQID').val();
    argument.push(ContactQID); //ContactQID
    argument.push(Status);//Status

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Approvals.asmx/iWrm_Transaction_Approvals_Sp_Approve";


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
                var req = JSON.parse(response.d);
                AlertDissmissalText(req.iMessage, req.iClass, "#divTransaction_Approvals", "before");
                $("#" + TransactionQID + '-tr').remove();
                jQuery('#inputhiddenTransaction').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Approvals", "before");
            }
        });

}

function Transactions_View(Argu, action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split('|');
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let ApprovalQID = Argus[2];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    if (!faltyValue(action)) {
        jQuery('#inputhiddenTransaction').val(Argu);
    }
    else {

        $("#TransactionDetailsLoad").removeClass("d-none");

        var argument = [];

        argument.push(WarehouseQID); //WarehouseQID
        argument.push(TransactionQID); //TransactionQID
        argument.push(ApprovalQID); //ApprovalQID
        let ContactQID = jQuery('#inputhiddenUser_ContactQID').val();
        argument.push(ContactQID); //ContactQID

        let Top = 'Top 1';
        argument.push(Top);//Top

        argument.push('');//Where
        argument.push(''); //Keyword
        argument.push('ORDER BY [DateTime] DESC');//Order

        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/Wrm/Transaction_Approvals.asmx/iWrm_Transaction_Approvals_Sp_Qry";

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
                    ViewTransaction(response.d);
                    ViewTransactionProducts(response.d);
                    $("#TransactionDetailsLoad").addClass("d-none");
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err, "Danger", "#divTransactions", "before");
                }
            });
    }
}
function ViewTransaction(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    if (rows.iTransaction.length > 0) {

        let stringRow = JSON.stringify(rows.iTransaction[0]);
        let row = JSON.parse(stringRow); let WarehouseQID = row["WarehouseQID"];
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
        let KeeperQID = row["KeeperQID"];
        let IsConfirmed = row["IsConfirmed"];
        let ConfirmKeeperQID = row["ConfirmKeeperQID"];
        let IsDeleted = row["IsDeleted"];
        let IsClosed = row["IsClosed"];
        let ReferenceModule = row["ReferenceModule"];
        let ReferenceID = row["ReferenceID"];
        let ReferenceDate = row["ReferenceDate"];
        let SourceWarehouseQID = row["SourceWarehouseQID"];
        let SourceQID = row["SourceQID"];
        let iAccountQID = row["iAccountQID"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];
        let iLangiUID = row["iLangiUID"];
        let iLangDescription = row["iLangDescription"];
        let iLangImpact = row["iLangImpact"];
        let RepQID_Name = row["RepQID_Name"];
        let iLangRepQID_Name = row["iLangRepQID_Name"];
        let ImpactQID_Name = row["ImpactQID_Name"];
        let iLangImpactQID_Name = row["iLangImpactQID_Name"];
        let BatchQID_Description = row["BatchQID_Description"];
        let iLangBatchQID_Description = row["iLangBatchQID_Description"];
        let KeeperQID_Note = row["KeeperQID_Note"];
        let iLangKeeperQID_Note = row["iLangKeeperQID_Note"];
        let ConfirmKeeperQID_Note = row["ConfirmKeeperQID_Note"];
        let iLangConfirmKeeperQID_Note = row["iLangConfirmKeeperQID_Note"];
        let GranteeQID_Name = row["GranteeQID_Name"];
        let iLangGranteeQID_Name = row["iLangGranteeQID_Name"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let iLangiAccountQID_Name = row["iLangiAccountQID_Name"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let iLangWarehouseQID_Name = row["iLangWarehouseQID_Name"];
        let ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
        let iLangImpactWarehouseQID_Name = row["iLangImpactWarehouseQID_Name"];
        let SourceWarehouseQID_Name = row["SourceWarehouseQID_Name"];
        let iLangSourceWarehouseQID_Name = row["iLangSourceWarehouseQID_Name"];
        let SourceQID_Description = row["SourceQID_Description"];

        $('#inputiUID').val(iUID);
        $('#inputDateTime').val(DateTime);
        $('#inputImpact').val(Impact);
        $('#inputImpactQID_Name').val(ImpactQID_Name);
        $('#inputReserveEndDateTime').val(ReserveEndDateTime);
        $('#inputWarehouseQID_Name').val(WarehouseQID_Name);
        $('#inputImpactWarehouseQID_Name').val(ImpactWarehouseQID_Name);
        $('#inputKeeperQID_Note').val(KeeperQID_Note);
        $('#inputConfirmKeeperQID_Note').val(ConfirmKeeperQID_Note);
        $('#inputRepQID_Name').val(RepQID_Name);
        $('#inputGranteeQID_Name').val(GranteeQID_Name);
        $('#textareaDescription').val(Description);
        $('#inputSourceWarehouseQID_Name').val(SourceWarehouseQID_Name);
        $('#textareaSourceQID_Description').val(SourceQID_Description);


        checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed, IsConfirmed);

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
        jQuery('#labelSourceWarehouseQID').text(SourceWarehouseQID);
        jQuery('#labelSourceQID').text(SourceQID);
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
}
function checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed, IsConfirmed) {
    if (isTruth(ExtraCost)) {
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
    if (isTruth(UnitCost)) {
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
    if (isTruth(ChangeDateTime)) {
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
    if (isTruth(IsDeleted)) {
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
    if (isTruth(IsClosed)) {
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
    if (isTruth(IsConfirmed)) {
        $("#labelIsConfirmed").addClass(["text-info"]);
        $("#labelIsConfirmed").addClass(["border-info"]);
        $("#labelIsConfirmed").removeClass(["text-secondary"]);
        $("#labelIsConfirmed").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsConfirmed").removeClass(["text-info"]);
        $("#labelIsConfirmed").removeClass(["border-info"]);
        $("#labelIsConfirmed").addClass(["text-secondary"]);
        $("#labelIsConfirmed").addClass(["border-secondary"]);
    }
}
function ViewTransactionProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactionDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionProducts", "before");
        return;
    }

    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iTransactionProducts.length; ++c) {

        var row = rows.iTransactionProducts[c];
        let WarehouseQID = row["WarehouseQID"];
        let TransactionQID = row["TransactionQID"];
        let SID = row["SID"];
        let ExpiredDate = row["ExpiredDate"];
        let Quantity = row["Quantity"];
        let TotalQuantity = row["TotalQuantity"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let BatchLot = row["BatchLot"];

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

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactionDetails').append(rowdetails);

}

function clearForm() {
    $('#inputiUID').val('');
    $('#inputDateTime').val('');
    $('#inputImpact').val('');
    $('#inputImpactQID_Name').val('');
    $('#inputReserveEndDateTime').val('');
    $('#inputWarehouseQID_Name').val('');
    $('#inputImpactWarehouseQID_Name').val('');
    $('#inputKeeperQID_Note').val('');
    $('#inputConfirmKeeperQID_Note').val('');
    $('#inputRepQID_Name').val('');
    $('#inputGranteeQID_Name').val('');
    $('#textareaDescription').val('');
    $('#inputSourceWarehouseQID_Name').val('');
    $('#textareaSourceQID_Description').val('');

    checkBoolean(false, false, false, false, false, false);
    jQuery('#tbodyTransactionDetails').html('');

    //systemtab
    jQuery('#labelWarehouseQID').text('');
    jQuery('#labeliQID').text('');
    jQuery('#labelRepQID').text('');
    jQuery('#labelGranteeQID').text('');
    jQuery('#labelImpactWarehouseQID').text('');
    jQuery('#labelImpactQID').text('');
    jQuery('#labelBatchQID').text('');
    jQuery('#labelKeeperQID').text('');
    jQuery('#labelConfirmKeeperQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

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
    jQuery('#FilterByWarehouse').append(warehouseoption);
}