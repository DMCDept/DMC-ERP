
jQuery(window).ready(
    function () {
        InitConfirm();
    }
);

function InitConfirm() {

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
                getTransactions();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Transactions_Confirm() {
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

    let hashes = window.location.href;
    let argu = hashes.split('/');

    //$('#ConfirmModal').modal('hide');
    $('#statusModal').modal('show');

    let WarehouseQID = argu[argu.length - 3];
    let iQID = argu[argu.length - 2];
    let ConfirmKeeperQID = argu[argu.length - 1];

    console.log('WarehouseQID:', WarehouseQID);
    console.log('iQID:', iQID);
    console.log('ConfirmKeeperQID:', ConfirmKeeperQID);

    argument.push(WarehouseQID);//WarehouseQID   0
    argument.push(iQID);//iQID   1
    argument.push(ConfirmKeeperQID);//ConfirmKeeperQID     2


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Confirm";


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
            showConfirmationMessage(response.d);
        },
        error: function (response, status, err) {
            AlertDissmissalText(err, "Danger", "#divTransactions", "before");
        }
    });
}

function showConfirmationMessage(result) {
    let confirmResult = JSON.parse(result);

    let msgNo = confirmResult.iClass;
    let msg = confirmResult.iMessage;
    let cls = '';

    
    if (msgNo === 'warning' || msgNo === 'success')
    {
        cls = msgNo;
    }    
    else {
        cls = 'danger';
    }

    let header = '';
    let headerHTML = jQuery('#statusModal').html();
    let headerStyle = headerHTML.replace('bg-light">', 'bg-' + cls + ' text-white">');
    header = header + headerStyle;
    jQuery('#statusModal').html(header);

    jQuery('#messageLbl').text(msg);
}

function getTransactions() {

    let hashes = window.location.href;
    let argu = hashes.split('/');

    $("#cardTransactions").removeClass(["d-none"]);
    $("#cardProducts").removeClass(["d-none"]);

    let WarehouseQID = argu[argu.length - 3];
    let iQID = argu[argu.length - 2];
    let ConfirmKeeperQID = argu[argu.length - 1];

    //$('#ConfirmModal').modal('hide');

    Transactions_Qry(WarehouseQID, iQID);
    TransactionProducts_Qry(WarehouseQID, iQID);
}

function Transactions_Qry(WarehouseQID, iQID) {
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

    argument.push(WarehouseQID); //WarehouseQID
    argument.push(iQID); //iQID
    argument.push(''); //RepQID
    argument.push(''); //GranteeQID
    argument.push(''); //ImpactWarehouseQID
    argument.push(''); //ImpactQID
    argument.push(''); //BatchQID
    argument.push(''); //KeeperQID
    argument.push(''); //ConfirmKeeperQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order
    argument.push(''); //CurrentKeeperQID
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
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
                ShowTransactionDetails(response.d);
                $("#TransactionLoad").addClass(["d-none"]);
                $("#rowDetails").removeClass(["d-none"]);
                $("#divTransactionStatus").removeClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}

function ShowTransactionDetails(result) {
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
    let KeeperQID = row["KeeperQID"];
    let IsConfirmed = row["IsConfirmed"];
    let ConfirmKeeperQID = row["ConfirmKeeperQID"];
    let IsDeleted = row["IsDeleted"];
    let IsClosed = row["IsClosed"];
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

    const array = [
        { id: "lbliQID", lblTxt: "Transaction ID", result:  iQID },
        //{ id: "lblWarehouseQID", lblTxt: "WarehouseQID", result: WarehouseQID },
        { id: "lblWarehouseQID_Name", lblTxt: "Warehouse Name", result: WarehouseQID_Name },
        //{ id: "lbliLangWarehouseQID_Name", lblTxt: "iLangWarehouseQID_Name", result:  iLangWarehouseQID_Name },
        { id: "lbliUID", lblTxt: "iUID", result: iUID },
        //{ id: "lbliLangiUID", lblTxt: "iLangiUID", result:  iLangiUID },
        { id: "lblDescription", lblTxt: "Description", result: Description },
        //{ id: "lbliLangDescription", lblTxt: "iLangDescription", result:  iLangDescription },
        { id: "lblDateTime", lblTxt: "Date Time", result:  DateTime },
        { id: "lblReserveEndDateTime", lblTxt: "Reserve End Date Time", result:  ReserveEndDateTime },
        //{ id: "lblRepQID", lblTxt: "RepQID", result: RepQID },
        { id: "lblRepQID_Name", lblTxt: "Rep Name", result: RepQID_Name },
        //{ id: "lbliLangRepQID_Name", lblTxt: "iLangRepQID_Name", result:  iLangRepQID_Name },
        //{ id: "lblGranteeQID", lblTxt: "GranteeQID", result: GranteeQID },
        { id: "lblGranteeQID_Name", lblTxt: "Grantee Name", result: GranteeQID_Name },
        //{ id: "lbliLangGranteeQID_Name", lblTxt: "iLangGranteeQID_Name", result:  iLangGranteeQID_Name },
        //{ id: "lblImpactWarehouseQID", lblTxt: "ImpactWarehouseQID", result: ImpactWarehouseQID },
        { id: "lblImpactWarehouseQID_Name", lblTxt: "Impact Warehouse Name", result: ImpactWarehouseQID_Name },
        //{ id: "lbliLangImpactWarehouseQID_Name", lblTxt: "iLangImpactWarehouseQID_Name", result:  iLangImpactWarehouseQID_Name },
        //{ id: "lblImpactQID", lblTxt: "ImpactQID", result: ImpactQID },
        { id: "lblImpactQID_Name", lblTxt: "Impact Name", result: ImpactQID_Name },
        //{ id: "lbliLangImpactQID_Name", lblTxt: "iLangImpactQID_Name", result:  iLangImpactQID_Name },
        { id: "lblImpact", lblTxt: "Impact", result: Impact },
        //{ id: "lbliLangImpact", lblTxt: "iLangImpact", result:  iLangImpact },
        //{ id: "lblExtraCost", lblTxt: "ExtraCost", result:  ExtraCost },
        //{ id: "lblUnitCost", lblTxt: "UnitCost", result:  UnitCost },
        //{ id: "lblChangeDateTime", lblTxt: "ChangeDateTime", result:  ChangeDateTime },
        //{ id: "lblBatchQID", lblTxt: "BatchQID", result: BatchQID },
        { id: "lblBatchQID_Description", lblTxt: "Batch Description", result: BatchQID_Description },
        //{ id: "lbliLangBatchQID_Description", lblTxt: "iLangBatchQID_Description", result:  iLangBatchQID_Description },
        //{ id: "lblKeeperQID", lblTxt: "KeeperQID", result: KeeperQID },
        { id: "lblKeeperQID_Note", lblTxt: "Keeper Note", result: KeeperQID_Note },
        //{ id: "lbliLangKeeperQID_Note", lblTxt: "iLangKeeperQID_Note", result:  iLangKeeperQID_Note },
        //{ id: "lblIsConfirmed", lblTxt: "IsConfirmed", result:  IsConfirmed },
        //{ id: "lblConfirmKeeperQID", lblTxt: "ConfirmKeeperQID", result: ConfirmKeeperQID },
        { id: "lblConfirmKeeperQID_Note", lblTxt: "Confirm Keeper Note", result: ConfirmKeeperQID_Note },
        //{ id: "lbliLangConfirmKeeperQID_Note", lblTxt: "iLangConfirmKeeperQID_Note", result:  iLangConfirmKeeperQID_Note },
        //{ id: "lblIsDeleted", lblTxt: "IsDeleted", result:  IsDeleted },
        //{ id: "lblIsClosed", lblTxt: "IsClosed", result: IsClosed },
        //{ id: "lbliAccountQID", lblTxt: "iAccountQID", result:  iAccountQID },
        { id: "lbliAccountQID_Name", lblTxt: "Account Name", result: iAccountQID_Name },
        //{ id: "lbliLangiAccountQID_Name", lblTxt: "iLangiAccountQID_Name", result:  iLangiAccountQID_Name },
        { id: "lbliEntry", lblTxt: "Entry", result:  iEntry },
        { id: "lbliEntryTime", lblTxt: "Entry Time", result:  iEntryTime },
        { id: "lbliEntrySystem", lblTxt: "Entry System", result:  iEntrySystem },
        { id: "lbliEntryDevice", lblTxt: "Entry Device", result:  iEntryDevice },
        { id: "lbliModify", lblTxt: "Modify", result:  iModify },
        { id: "lbliModifyTime", lblTxt: "Modify Time", result:  iModifyTime },
        { id: "lbliModifySystem", lblTxt: "Modify System", result:  iModifySystem },
        { id: "lbliModifyDevice", lblTxt: "Modify Device", result:  iModifyDevice },
    ];

    checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed, IsConfirmed);

    jQuery('#rowDetails').html('');
    var rowdetails = '';
    for (c = 0; c < array.length; ++c) {
        let item = array[c];
        let txt = item.result;
        if (txt === '')
            txt = '---';
        rowdetails += `
            <div class="col-4" id="div-${item.id}">
                <p>${item.lblTxt}: <label id="${item.id}" class="text-info border border-info rounded ml-3 mt-1 p-1 w-100 text-center">${txt}</label></p>
            </div>
        `;
    }
    $('#rowDetails').append(rowdetails);

}

function checkBoolean(ExtraCost, UnitCost, ChangeDateTime, IsDeleted, IsClosed, IsConfirmed) {
    if (ExtraCost === 'True') {
        $("#labelExtraCost").addClass(["border-success"]);
        $("#labelExtraCost").addClass(["text-success"]);
        $("#labelExtraCost").removeClass(["border-secondary"]);
        $("#labelExtraCost").removeClass(["text-secondary"]);

    }
    if (UnitCost === 'True') {
        $("#labelUnitCost").removeClass(["text-success"]);
        $("#labelUnitCost").removeClass(["border-success"]);
        $("#labelUnitCost").addClass(["text-secondary"]);
        $("#labelUnitCost").addClass(["border-secondary"]);

    }
    if (ChangeDateTime === 'True') {
        $("#labelChangeDateTime").removeClass(["text-success"]);
        $("#labelChangeDateTime").removeClass(["border-success"]);
        $("#labelChangeDateTime").addClass(["text-secondary"]);
        $("#labelChangeDateTime").addClass(["border-secondary"]);
    }
    if (IsDeleted === 'True') {
        $("#labelIsDeleted").addClass(["text-danger"]);
        $("#labelIsDeleted").addClass(["border-danger"]);
        $("#labelIsDeleted").removeClass(["text-secondary"]);
        $("#labelIsDeleted").removeClass(["border-secondary"]);
    }
    if (IsClosed === 'True') {
        $("#labelIsClosed").addClass(["text-warning"]);
        $("#labelIsClosed").addClass(["border-warning"]);
        $("#labelIsClosed").removeClass(["text-secondary"]);
        $("#labelIsClosed").removeClass(["border-secondary"]);
    }
    if (IsConfirmed === 'True') {
        $("#labelIsConfirmed").addClass(["text-primary"]);
        $("#labelIsConfirmed").addClass(["border-primary"]);
        $("#labelIsConfirmed").removeClass(["text-secondary"]);
        $("#labelIsConfirmed").removeClass(["border-secondary"]);
    }
}

function TransactionProducts_Qry(WarehouseQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionProductsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(WarehouseQID); //WarehouseQID
    argument.push(iQID); //TransactionQID
    argument.push(''); //SID
    argument.push(''); //BarCode
    argument.push(''); //ProductQID
    argument.push(''); //KitQID
    argument.push(''); //RootQID
    argument.push(''); //CopySID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //BatchQID
    argument.push(''); //BatchSID
    argument.push(''); //RepQID
    argument.push(''); //GranteeQID
    argument.push(''); //ImpactWarehouseQID
    argument.push(''); //ImpactQID
    argument.push(''); //SourceSID
    argument.push(''); //KeeperQID
    argument.push(''); //ConfirmKeeperQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry";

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
                ShowTransactionProducts(response.d);
                $("#TransactionProductsLoad").addClass(["d-none"]);
                $("#tabelTransactionProducts").removeClass(["d-none"]);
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
        AlertDissmissalText(msg, cls, "#tabelTransactionProducts", "before");
        return;
    }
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

        rowdetails += '<tr class="align-content-center"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField">' + ProductQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField">' + BatchLot + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-UnitCostField">' + UnitCost + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' + Quantity + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-TotalQuantityField">' + TotalQuantity + '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactionDetails').append(rowdetails);

}

function Transaction_Print() {
    let hashes = window.location.href;
    let argu = hashes.split('/');

    let WarehouseQID = argu[argu.length - 3];
    let iQID = argu[argu.length - 2];

    let href = '/WRM/Transactions_Print/' + WarehouseQID + '/' + iQID;

    window.open(href, '_blank');
}